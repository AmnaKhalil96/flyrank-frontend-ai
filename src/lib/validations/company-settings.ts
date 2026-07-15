import { z } from "zod";

const optionalUrl = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || /^https?:\/\/.+/.test(value),
    "Must be a valid URL starting with http:// or https://",
  );

export const companySettingsSchema = z.object({
  companyName: z
    .string()
    .trim()
    .min(2, "Company name must be at least 2 characters")
    .max(100, "Company name must be 100 characters or less"),
  tagline: z
    .string()
    .trim()
    .max(160, "Tagline must be 160 characters or less"),
  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters")
    .max(1000, "Description must be 1000 characters or less"),
  foundedYear: z
    .string()
    .trim()
    .refine(
      (value) => {
        if (value === "") return true;
        const year = Number(value);
        const currentYear = new Date().getFullYear();
        return Number.isInteger(year) && year >= 1900 && year <= currentYear;
      },
      "Enter a valid year between 1900 and the current year",
    ),
  email: z
    .string()
    .trim()
    .min(1, "Business email is required")
    .email("Must be a valid email address"),
  phone: z
    .string()
    .trim()
    .min(7, "Phone number must be at least 7 characters")
    .max(20, "Phone number must be 20 characters or less"),
  address: z
    .string()
    .trim()
    .min(5, "Address must be at least 5 characters")
    .max(200, "Address must be 200 characters or less"),
  city: z
    .string()
    .trim()
    .min(2, "City must be at least 2 characters")
    .max(100, "City must be 100 characters or less"),
  country: z
    .string()
    .trim()
    .min(2, "Country must be at least 2 characters")
    .max(100, "Country must be 100 characters or less"),
  website: optionalUrl,
  timezone: z.string().trim().min(1, "Timezone is required"),
  businessHours: z
    .string()
    .trim()
    .min(5, "Business hours must be at least 5 characters")
    .max(200, "Business hours must be 200 characters or less"),
  linkedin: optionalUrl,
  instagram: optionalUrl,
  twitter: optionalUrl,
  facebook: optionalUrl,
  youtube: optionalUrl,
});

export type CompanySettingsFormValues = z.infer<typeof companySettingsSchema>;

export const defaultCompanySettings: CompanySettingsFormValues = {
  companyName: "Innovaira Tech",
  tagline: "Premium Digital Experiences for Businesses That Want to Grow.",
  description:
    "Innovaira Tech is a modern digital agency helping businesses establish, grow, and scale their online presence through professional web development, Shopify solutions, branding, and digital marketing.",
  foundedYear: "2020",
  email: "hello@innovairatech.com",
  phone: "+1 (555) 123-4567",
  address: "123 Innovation Drive, Suite 400",
  city: "San Francisco",
  country: "United States",
  website: "https://innovairatech.com",
  timezone: "America/Los_Angeles",
  businessHours: "Mon–Fri: 9:00 AM – 6:00 PM PST",
  linkedin: "https://linkedin.com/company/innovairatech",
  instagram: "https://instagram.com/innovairatech",
  twitter: "",
  facebook: "",
  youtube: "",
};
