import { describe, it, expect, vi } from "vitest";
import { requestRead, withReadScope } from "./read-scope";

describe("read-only request scope", () => {
  it("shares in-flight work within each request and separates concurrent requests", async () => {
    let id = 0;
    const load = vi.fn(async () => ++id);
    const user = requestRead(load);
    const membership = requestRead(async () => (await user()) * 10);
    const run = () =>
      withReadScope(async () => Promise.all([user(), membership(), user()]));
    expect(await Promise.all([run(), run()])).toEqual([
      [1, 10, 1],
      [2, 20, 2],
    ]);
    expect(load).toHaveBeenCalledTimes(2);
    expect(await run()).toEqual([3, 30, 3]);
  });
  it("does not reuse a rejected verification or the previous identity in another scope", async () => {
    const read = requestRead(
      vi
        .fn()
        .mockRejectedValueOnce(Error("denied"))
        .mockResolvedValueOnce(null),
    );
    await expect(withReadScope(read)).rejects.toThrow("denied");
    expect(await withReadScope(read)).toBeNull();
  });
});
