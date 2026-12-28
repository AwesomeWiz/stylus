import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";

import { getCurrentOrganizationContext } from "@/modules/organizations/server/context";

export const getWorkspaceContext = cache(async () => {
  const context = await getCurrentOrganizationContext();
  if (!context) redirect("/organization/new");
  // The context validates the signed-in user, active membership and RLS-visible organization.
  // Company profile progress controls editing only.
  return context;
});
