import {
  CompanySettingsForm,
  CompanySettingsFormHeader,
} from "@/components/settings/company-settings-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Company Settings | Innovaira Tech Admin",
  description:
    "Manage your digital agency's company profile, contact details, and social media links.",
};

export default function CompanySettingsPage() {
  return (
    <div className="min-h-full bg-background">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-primary/20 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-secondary/10 blur-[120px]"
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <CompanySettingsFormHeader />
        <CompanySettingsForm />
      </div>
    </div>
  );
}
