import "server-only";
import { z } from "zod";

import type {
  KnowledgeMemoryRow,
  MemoryDomain,
} from "@/lib/supabase/database.types";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getOnboardingData } from "@/modules/onboarding/server/data";

import {
  composeCompanyKnowledge,
  type CompanyKnowledge,
} from "../company-knowledge";
import type { MemoryFilters } from "../schemas";

const memoryColumns =
  "archived_at, archived_by, content, created_at, created_by, domain, effective_at, id, kind, metadata, organization_id, plugin_id, provenance, search_vector, source_reference, title, updated_at, updated_by";

/** Exact canonical opener; RLS checks current membership on this data boundary. */
export async function getCompanyMemory(organizationId: string, id: string) {
  if (!z.uuid().safeParse(id).success) return [];
  const db = await createServerSupabaseClient(),
    result = await db
      .from("knowledge_memories")
      .select(memoryColumns)
      .eq("organization_id", organizationId)
      .eq("domain", "company")
      .eq("id", id)
      .maybeSingle();
  if (result.error) throw Error("Company Memory could not load.");
  return result.data ? [result.data] : [];
}

export async function getCompanyKnowledge(
  organizationId: string,
): Promise<CompanyKnowledge> {
  const profile = await getOnboardingData(organizationId);
  const published = profile.progress?.completed_at ? profile : null;
  return composeCompanyKnowledge({
    audience: published?.audience ?? null,
    brand: published?.brand ?? null,
    company: published?.company ?? null,
    competitors: published?.competitors ?? [],
    marketing: published?.marketing ?? null,
    organizationId,
  });
}

export async function getCompanyMemories(
  organizationId: string,
  filters: MemoryFilters,
) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.rpc("search_company_memories", {
    p_include_archived: filters.archived,
    p_kinds: filters.kind ? [filters.kind] : null,
    p_limit: 50,
    p_organization_id: organizationId,
    p_provenance: filters.provenance ? [filters.provenance] : null,
    p_search: filters.search || null,
  });
  if (error) throw new Error("Company memory could not be loaded.");
  return data ?? [];
}

export async function retrieveMemoriesForContext(input: {
  domains: readonly MemoryDomain[];
  limit: number;
  organizationId: string;
  search?: string;
}): Promise<KnowledgeMemoryRow[]> {
  if (!input.domains.length) return [];
  const supabase = await createServerSupabaseClient();
  let query = supabase
    .from("knowledge_memories")
    .select(memoryColumns)
    .eq("organization_id", input.organizationId)
    .in("domain", [...input.domains])
    .is("archived_at", null)
    .order("updated_at", { ascending: false })
    .order("id", { ascending: false })
    .limit(input.limit);
  if (input.search)
    query = query.textSearch("search_vector", input.search, {
      config: "simple",
      type: "websearch",
    });
  const { data, error } = await query;
  if (error) throw new Error("Authorized memory context could not be loaded.");
  return (data ?? []) as KnowledgeMemoryRow[];
}
