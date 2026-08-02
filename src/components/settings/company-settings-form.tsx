"use client";

import { Button } from "@/components/ui/button";
import { FormField, FormSection } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  companySettingsSchema,
  defaultCompanySettings,
  type CompanySettingsFormValues,
} from "@/lib/validations/company-settings";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Building2,
  CheckCircle2,
  Globe2,
  Mail,
  Share2,
  Upload,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

const TIMEZONE_OPTIONS = [
  { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
  { value: "America/Denver", label: "Mountain Time (MT)" },
  { value: "America/Chicago", label: "Central Time (CT)" },
  { value: "America/New_York", label: "Eastern Time (ET)" },
  { value: "Europe/London", label: "London (GMT)" },
  { value: "Europe/Paris", label: "Central European Time (CET)" },
  { value: "Asia/Dubai", label: "Gulf Standard Time (GST)" },
  { value: "Asia/Kolkata", label: "India Standard Time (IST)" },
  { value: "Asia/Singapore", label: "Singapore Time (SGT)" },
  { value: "Australia/Sydney", label: "Australian Eastern Time (AET)" },
];

type SubmitStatus = "idle" | "success" | "error";

function LogoUploadPlaceholder() {
  return (
    <div className="sm:col-span-2">
      <p
        id="logo-label"
        className="mb-2 block text-sm font-medium text-text-secondary"
      >
        Company logo
      </p>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div
          role="img"
          aria-label="Company logo placeholder — no logo uploaded"
          className="flex size-20 shrink-0 items-center justify-center rounded-[var(--radius-card)] border-2 border-dashed border-border bg-card/50"
        >
          <Building2 className="size-8 text-text-muted" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled
            aria-describedby="logo-hint"
          >
            <Upload className="size-3.5" aria-hidden="true" />
            Upload logo
          </Button>
          <p id="logo-hint" className="text-xs text-text-muted">
            PNG, SVG, or WebP · Max 2 MB · Requires backend integration
          </p>
        </div>
      </div>
    </div>
  );
}

export function CompanySettingsForm() {
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<CompanySettingsFormValues>({
    resolver: zodResolver(companySettingsSchema),
    defaultValues: defaultCompanySettings,
    mode: "onBlur",
  });

  async function onSubmit(values: CompanySettingsFormValues) {
    setSubmitStatus("idle");

    try {
      await new Promise((resolve) => setTimeout(resolve, 900));
      console.info("Company settings saved:", values);
      reset(values);
      setSubmitStatus("success");
    } catch {
      setSubmitStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-8"
      aria-label="Company settings form"
    >
      <FormSection
        title="General Information"
        description="Core details that appear across your marketing site and admin dashboard."
      >
        <LogoUploadPlaceholder />

        <FormField
          id="companyName"
          label="Company name"
          required
          error={errors.companyName?.message}
          className="sm:col-span-2"
        >
          <Input
            id="companyName"
            autoComplete="organization"
            error={Boolean(errors.companyName)}
            {...register("companyName")}
          />
        </FormField>

        <FormField
          id="tagline"
          label="Tagline"
          hint="A short phrase displayed in the hero section and meta descriptions."
          error={errors.tagline?.message}
          className="sm:col-span-2"
        >
          <Input
            id="tagline"
            error={Boolean(errors.tagline)}
            {...register("tagline")}
          />
        </FormField>

        <FormField
          id="description"
          label="Company description"
          required
          hint="Used on the About page, footer, and SEO metadata."
          error={errors.description?.message}
          className="sm:col-span-2"
        >
          <Textarea
            id="description"
            error={Boolean(errors.description)}
            {...register("description")}
          />
        </FormField>

        <FormField
          id="foundedYear"
          label="Founded year"
          hint="Optional — shown in the About section."
          error={errors.foundedYear?.message}
        >
          <Input
            id="foundedYear"
            type="number"
            inputMode="numeric"
            min={1900}
            max={new Date().getFullYear()}
            placeholder="2020"
            error={Boolean(errors.foundedYear)}
            {...register("foundedYear")}
          />
        </FormField>

        <FormField
          id="website"
          label="Website URL"
          hint="Your primary public website address."
          error={errors.website?.message}
        >
          <Input
            id="website"
            type="url"
            autoComplete="url"
            placeholder="https://yourcompany.com"
            error={Boolean(errors.website)}
            {...register("website")}
          />
        </FormField>
      </FormSection>

      <FormSection
        title="Contact Details"
        description="How clients and leads can reach your agency."
      >
        <FormField
          id="email"
          label="Business email"
          required
          error={errors.email?.message}
        >
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="hello@company.com"
            error={Boolean(errors.email)}
            {...register("email")}
          />
        </FormField>

        <FormField
          id="phone"
          label="Phone number"
          required
          error={errors.phone?.message}
        >
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 (555) 123-4567"
            error={Boolean(errors.phone)}
            {...register("phone")}
          />
        </FormField>

        <FormField
          id="address"
          label="Street address"
          required
          error={errors.address?.message}
          className="sm:col-span-2"
        >
          <Input
            id="address"
            autoComplete="street-address"
            error={Boolean(errors.address)}
            {...register("address")}
          />
        </FormField>

        <FormField
          id="city"
          label="City"
          required
          error={errors.city?.message}
        >
          <Input
            id="city"
            autoComplete="address-level2"
            error={Boolean(errors.city)}
            {...register("city")}
          />
        </FormField>

        <FormField
          id="country"
          label="Country"
          required
          error={errors.country?.message}
        >
          <Input
            id="country"
            autoComplete="country-name"
            error={Boolean(errors.country)}
            {...register("country")}
          />
        </FormField>
      </FormSection>

      <FormSection
        title="Business Hours"
        description="When your team is available for consultations and support."
      >
        <FormField
          id="timezone"
          label="Timezone"
          required
          error={errors.timezone?.message}
        >
          <Select
            id="timezone"
            error={Boolean(errors.timezone)}
            {...register("timezone")}
          >
            {TIMEZONE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField
          id="businessHours"
          label="Business hours"
          required
          hint='Example: "Mon–Fri: 9:00 AM – 6:00 PM"'
          error={errors.businessHours?.message}
        >
          <Input
            id="businessHours"
            placeholder="Mon–Fri: 9:00 AM – 6:00 PM"
            error={Boolean(errors.businessHours)}
            {...register("businessHours")}
          />
        </FormField>
      </FormSection>

      <FormSection
        title="Social Media"
        description="Optional links to your agency's social profiles."
      >
        <FormField
          id="linkedin"
          label="LinkedIn"
          error={errors.linkedin?.message}
        >
          <Input
            id="linkedin"
            type="url"
            placeholder="https://linkedin.com/company/your-agency"
            error={Boolean(errors.linkedin)}
            {...register("linkedin")}
          />
        </FormField>

        <FormField
          id="instagram"
          label="Instagram"
          error={errors.instagram?.message}
        >
          <Input
            id="instagram"
            type="url"
            placeholder="https://instagram.com/your-agency"
            error={Boolean(errors.instagram)}
            {...register("instagram")}
          />
        </FormField>

        <FormField
          id="twitter"
          label="X (Twitter)"
          error={errors.twitter?.message}
        >
          <Input
            id="twitter"
            type="url"
            placeholder="https://x.com/your-agency"
            error={Boolean(errors.twitter)}
            {...register("twitter")}
          />
        </FormField>

        <FormField
          id="facebook"
          label="Facebook"
          error={errors.facebook?.message}
        >
          <Input
            id="facebook"
            type="url"
            placeholder="https://facebook.com/your-agency"
            error={Boolean(errors.facebook)}
            {...register("facebook")}
          />
        </FormField>

        <FormField
          id="youtube"
          label="YouTube"
          error={errors.youtube?.message}
          className="sm:col-span-2"
        >
          <Input
            id="youtube"
            type="url"
            placeholder="https://youtube.com/@your-agency"
            error={Boolean(errors.youtube)}
            {...register("youtube")}
          />
        </FormField>
      </FormSection>

      <div
        role="status"
        aria-live="polite"
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="space-y-1">
          {submitStatus === "success" ? (
            <p className="flex items-center gap-2 text-sm text-success">
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
              Company settings saved successfully.
            </p>
          ) : submitStatus === "error" ? (
            <p className="text-sm text-danger">
              Something went wrong. Please try again.
            </p>
          ) : (
            <p className="text-sm text-text-muted">
              {isDirty ? "You have unsaved changes." : "All changes are saved."}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            type="button"
            variant="ghost"
            disabled={isSubmitting || !isDirty}
            onClick={() => {
              reset(defaultCompanySettings);
              setSubmitStatus("idle");
            }}
          >
            Reset to defaults
          </Button>
          <Button type="submit" isLoading={isSubmitting} disabled={!isDirty}>
            Save settings
          </Button>
        </div>
      </div>
    </form>
  );
}

export function CompanySettingsFormHeader() {
  return (
    <header className="mb-10">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-glass px-3 py-1 text-xs font-medium text-primary backdrop-blur-md">
        <Building2 className="size-3.5" aria-hidden="true" />
        Admin Dashboard
      </div>
      <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Company Settings
      </h1>
      <p className="mt-3 max-w-2xl text-base text-text-secondary">
        Manage your agency&apos;s public profile, contact information, and
        social presence. Changes here will reflect across your marketing
        website.
      </p>

      <div className="mt-6 flex flex-wrap gap-4 text-sm text-text-muted">
        <span className="inline-flex items-center gap-2">
          <Globe2 className="size-4 text-primary" aria-hidden="true" />
          Public profile
        </span>
        <span className="inline-flex items-center gap-2">
          <Mail className="size-4 text-primary" aria-hidden="true" />
          Contact details
        </span>
        <span className="inline-flex items-center gap-2">
          <Share2 className="size-4 text-primary" aria-hidden="true" />
          Social links
        </span>
      </div>
    </header>
  );
}
