import "server-only";

import { requestRead } from "@/lib/read-scope";
import { cache } from "react";
import { cookies } from "next/headers";

import type {
  MembershipRow,
  OrganizationRow,
} from "@/lib/supabase/database.types";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { requireAuthenticatedUser } from "@/modules/auth/server/session";

import {
  authorizeOrganizationMembership,
  OrganizationAccessDeniedError,
  type MembershipLookup,
} from "../authorization";

export interface OrganizationContext {
  membership: MembershipRow;
  organization: OrganizationRow;
  user: Awaited<ReturnType<typeof requireAuthenticatedUser>>;
}

function createMembershipLookup(
  supabase: Awaited<ReturnType<typeof createServerSupabaseClient>>,
): MembershipLookup {
  return {
    async findMembership({ organizationId, userId }) {
      const { data, error } = await supabase
        .from("memberships")
        .select("created_at, organization_id, removed_at, role, user_id")
        .eq("organization_id", organizationId)
        .eq("user_id", userId)
        .maybeSingle();

      if (error) {
        throw new OrganizationAccessDeniedError();
      }

      return data;
    },
  };
}

export async function requireOrganizationMembership(organizationId: string) {
  const user = await requireAuthenticatedUser();
  const supabase = await createServerSupabaseClient();
  const membership = await authorizeOrganizationMembership({
    lookup: createMembershipLookup(supabase),
    organizationId,
    userId: user.id,
  });
  const { data: organization, error } = await supabase
    .from("organizations")
    .select("created_at, created_by, id, name, updated_at")
    .eq("id", membership.organization_id)
    .single();

  if (error || !organization) {
    throw new OrganizationAccessDeniedError();
  }

  return { membership, organization, user } satisfies OrganizationContext;
}

export const getCurrentOrganizationContext = requestRead(
  async (): Promise<OrganizationContext | null> => {
    const user = await requireAuthenticatedUser();
    const supabase = await createServerSupabaseClient();
    const selectedOrganizationId = (await cookies()).get(
      "stylus_organization_id",
    )?.value;
    // Keep the outer relationship so a missing or RLS-hidden organization
    // fails closed instead of silently selecting another membership.
    const activeMemberships = () =>
      supabase
        .from("memberships")
        .select(
          "created_at, organization_id, removed_at, role, user_id, organization:organizations(id,name,created_at,created_by,updated_at)",
        )
        .eq("user_id", user.id)
        .is("removed_at", null);
    const selected = selectedOrganizationId
      ? await activeMemberships()
          .eq("organization_id", selectedOrganizationId)
          .maybeSingle()
      : null;
    const { data, error } = selected?.data
      ? selected
      : await activeMemberships()
          .order("created_at", { ascending: true })
          .limit(1)
          .maybeSingle();

    if (error) {
      throw new OrganizationAccessDeniedError();
    }

    if (!data) return null;
    const { organization, ...membership } = data;

    // This row was just read for the authenticated user. Validate it without
    // selecting it a second time. React cache lasts only for this request;
    // requireOrganizationMembership remains an uncached explicit boundary.
    await authorizeOrganizationMembership({
      lookup: { findMembership: async () => membership },
      organizationId: membership.organization_id,
      userId: user.id,
    });
    if (!organization || organization.id !== membership.organization_id) {
      throw new OrganizationAccessDeniedError();
    }
    return { membership, organization, user } satisfies OrganizationContext;
  },
);

/** Read-only composition within one server render, never a cross-request cache. */
export const getOrganizationContextForRead = cache(
  async (organizationId: string) => {
    const current = await getCurrentOrganizationContext();
    if (current?.organization.id === organizationId) return current;
    return requireOrganizationMembership(organizationId);
  },
);
