import { redirect } from "next/navigation";
import type { Route } from "next";
import { OnboardingReview } from "@/components/onboarding/review";
import { PageHeader } from "@/components/ui/page-header";
import { canManageOrganization } from "@/modules/organizations/authorization";
import { getCurrentOnboardingData } from "@/modules/onboarding/server/data";
import Link from "next/link";
import { getProfileResumePath } from "@/modules/onboarding/routing";

export default async function CompanyProfilePage() {
  const data = await getCurrentOnboardingData();
  if (!data) redirect("/organization/new");
  if (!data.progress?.completed_at) {
    const path = getProfileResumePath({
      completedAt: null,
      currentStep: data.progress?.current_step ?? 1,
      role: data.context.membership.role,
    });
    return (
      <>
        <PageHeader title="Company profile" />
        <div className="mt-6 max-w-prose space-y-3 text-sm">
          {path ? (
            <>
              <p>
                Describe your product and customers when you’re ready. You can
                save a draft and return here at any time.
              </p>
              <Link
                className="text-primary inline-flex min-h-11 items-center underline"
                href={path as Route}
                prefetch={false}
              >
                {data.progress
                  ? "Resume company profile"
                  : "Set up company profile"}
              </Link>
            </>
          ) : (
            <p>
              An owner or administrator can complete the company profile. You
              can keep working while it’s in progress.
            </p>
          )}
          <Link className="flex min-h-11 items-center underline" href="/home">
            Back to Home
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader
        description="Owners and administrators can update this profile."
        title="Company profile"
      />
      <div className="mt-8 max-w-3xl">
        <OnboardingReview
          canEdit={canManageOrganization(data.context.membership.role)}
          data={data}
        />
      </div>
    </>
  );
}

export const metadata = { title: "Company profile" };
