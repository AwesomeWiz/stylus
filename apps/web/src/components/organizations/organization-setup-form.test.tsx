import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { OrganizationSetupForm } from "./organization-setup-form";
import { createOrganizationAction } from "@/modules/organizations/actions";
vi.mock("@/modules/organizations/actions", () => ({
  createOrganizationAction: vi.fn(),
}));
afterEach(cleanup);
it("preserves the name and focuses the field after rejected organization creation", async () => {
  vi.mocked(createOrganizationAction).mockResolvedValueOnce({
    status: "error",
    fieldErrors: { name: ["Use at least two characters."] },
  });
  render(<OrganizationSetupForm />);
  const field = screen.getByLabelText("Organization name");
  fireEvent.change(field, { target: { value: "A" } });
  fireEvent.click(screen.getByRole("button", { name: "Create organization" }));
  await waitFor(() => expect(field).toHaveFocus());
  expect(field).toHaveValue("A");
  expect(field).toHaveAccessibleDescription("Use at least two characters.");
  expect(createOrganizationAction).toHaveBeenCalledTimes(1);
});
