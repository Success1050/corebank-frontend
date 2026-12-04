import { SquarePen } from "lucide-react";

import { ComingSoonButton } from "@/components/shared/coming-soon-button";
import { DetailList } from "@/components/shared/detail-list";
import { StatusBadge } from "@/components/shared/status-badge";

import type { CustomerProfile } from "../../details-types";
import { formatDob, mask } from "./shared";

/** Figma: Customer Management → Profile tab. */
export function ProfileTab({ profile }: { profile: CustomerProfile }) {
  return (
    <div className="flex flex-col gap-4">
      <InfoCard title="Personal Information">
        <DetailList
          className="lg:grid-cols-3 2xl:grid-cols-6"
          columns={2}
          items={[
            { label: "Customer ID", value: profile.customerNumber },
            { label: "First Name", value: profile.firstName },
            { label: "Middle Name", value: profile.middleName || "-" },
            { label: "Last Name", value: profile.lastName },
            { label: "Date of Birth", value: formatDob(profile.dateOfBirth) },
            { label: "Gender", value: profile.gender },
            { label: "Nationality", value: profile.nationality },
            { label: "Marital Status", value: profile.maritalStatus },
            { label: "Occupation", value: profile.occupation },
            { label: "BVN", value: mask(profile.bvn) },
            { label: "NIN", value: mask(profile.nin, 5, 3) },
            {
              label: "Status",
              value: <StatusBadge tone={profile.status === "active" ? "success" : "neutral"}>{profile.status === "active" ? "Active" : "Inactive"}</StatusBadge>,
            },
          ]}
        />
      </InfoCard>
      <InfoCard title="Contact Information">
        <DetailList
          className="lg:grid-cols-3 2xl:grid-cols-6"
          columns={2}
          items={[
            { label: "Primary Phone Number", value: profile.phone },
            { label: "Alternative", value: profile.altPhone ?? "-" },
            { label: "Email address", value: profile.email },
            { label: "State", value: profile.state },
            { label: "LGA/Province", value: profile.lga },
            { label: "Country", value: profile.country },
          ]}
        />
        <DetailList className="mt-6" columns={1} items={[{ label: "Residential Address", value: profile.address }]} />
      </InfoCard>
    </div>
  );
}

function InfoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-5 rounded-xl bg-card px-5 py-4">
      <header className="flex items-center justify-between gap-4">
        <h2 className="text-base leading-7 font-medium text-deep">{title}</h2>
        <ComingSoonButton
          feature="Editing customer information"
          className="inline-flex items-center gap-2 rounded-md text-sm leading-5 font-medium text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          <SquarePen className="size-5" aria-hidden />
          Edit Information
        </ComingSoonButton>
      </header>
      {children}
    </section>
  );
}
