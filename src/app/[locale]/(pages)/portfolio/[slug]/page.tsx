import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { PortfolioDetailPage, getProjectMeta, getProjectSlugs } from '@/components/pages/PortfolioDetailPage'
import type { Locale } from '@/lib/i18n/config'
import { generatePortfolioDetailAlternates, generateOpenGraph } from '@/lib/seo'

type Props = {
  params: Promise<{ locale: string; slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const project = getProjectMeta(slug, locale as Locale)

  // Unknown slugs render the 404 page
  if (!project) return {}

  const { title, description } = project
  const fullTitle = `${title} | Trend Wood`
  const portfolioPath = locale === 'ro' ? '/portofoliu' : '/portfolio'

  return {
    title: fullTitle,
    description,
    alternates: generatePortfolioDetailAlternates(slug, locale as Locale),
    openGraph: generateOpenGraph(fullTitle, description, locale as Locale, `${portfolioPath}/${slug}`),
  }
}

export function generateStaticParams() {
  const slugs = getProjectSlugs()
  return slugs.map((slug) => ({ slug }))
}

export default async function PortfolioDetailRoute({ params }: Props) {
  const { locale, slug } = await params
  setRequestLocale(locale)

  return <PortfolioDetailPage locale={locale as Locale} slug={slug} />
}
