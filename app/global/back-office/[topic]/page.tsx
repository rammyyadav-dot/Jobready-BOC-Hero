import { notFound } from "next/navigation"
import { BackOfficeLanding, backOfficeMetadata } from "@/components/jobready/back-office-landing"
import { backOfficePages } from "@/lib/jobready-global-back-office"

type Props = { params: Promise<{ topic: string }> }
const pages = backOfficePages.filter(({ id }) => id > 5)
export const dynamicParams = false

export function generateStaticParams() {
  return pages.map(({ slug }) => ({ topic: slug }))
}

async function findPage(params: Props["params"]) {
  const { topic } = await params
  const page = pages.find(({ slug }) => slug === topic)
  if (!page) notFound()
  return page
}

export async function generateMetadata({ params }: Props) {
  return backOfficeMetadata(await findPage(params))
}

export default async function Topic({ params }: Props) {
  return <BackOfficeLanding page={await findPage(params)} />
}
