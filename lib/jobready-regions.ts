import { countryHubs } from "@/lib/jobready-country-hubs"

const languages = {
  uae: "en-ae",
  india: "en-in",
  "saudi-arabia": "en-sa",
  "uk-europe": "en-gb",
  usa: "en-us",
  singapore: "en-sg",
} as const

export const regionalAlternates = {
  "x-default": "/global",
  en: "/global",
  ...Object.fromEntries(countryHubs.map(({ slug }) => [languages[slug as keyof typeof languages], `/${slug}`])),
}

const configuredPhones: Record<string, string | undefined> = {
  uae: process.env.JOBREADY_PHONE_UAE,
  india: process.env.JOBREADY_PHONE_INDIA ?? "+919172712982",
  "saudi-arabia": process.env.JOBREADY_PHONE_SAUDI_ARABIA,
  "uk-europe": process.env.JOBREADY_PHONE_UK_EUROPE,
  usa: process.env.JOBREADY_PHONE_USA,
  singapore: process.env.JOBREADY_PHONE_SINGAPORE,
}

export function regionalPhone(slug: string) {
  const phone = configuredPhones[slug]
  return phone && /^\+[1-9]\d{7,14}$/.test(phone) ? phone : undefined
}
