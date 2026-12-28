import { beforeEach, describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ context: vi.fn() }));
vi.mock("@/modules/organizations/server/context", () => ({
  getCurrentOrganizationContext: mocks.context,
}));
vi.mock("next/navigation", () => ({
  redirect: (path: string) => {
    throw Error("redirect:" + path);
  },
}));
import { getWorkspaceContext } from "./workspace";
const context = {
  organization: { id: "org" },
  user: { id: "user" },
  membership: { role: "OWNER" },
};
beforeEach(() => {
  vi.clearAllMocks();
  mocks.context.mockResolvedValue(context);
});
describe("workspace admission", () => {
  it.each(["OWNER", "ADMIN", "MEMBER", "VIEWER"])(
    "admits an active %s without requiring a company profile",
    async (role) => {
      const current = { ...context, membership: { role } };
      mocks.context.mockResolvedValue(current);
      expect(await getWorkspaceContext()).toBe(current);
      expect(mocks.context).toHaveBeenCalledOnce();
    },
  );
  it("requires organization creation without an active membership", async () => {
    mocks.context.mockResolvedValue(null);
    await expect(getWorkspaceContext()).rejects.toThrow(
      "redirect:/organization/new",
    );
  });
  it("fails closed when membership cannot be verified", async () => {
    mocks.context.mockRejectedValue(new Error("Access denied"));
    await expect(getWorkspaceContext()).rejects.toThrow("Access denied");
  });
});
