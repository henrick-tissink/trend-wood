import Image from 'next/image'
import NextLink from 'next/link'
import { getTranslations } from 'next-intl/server'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { FadeIn } from '@/components/ui/FadeIn'
import type { Locale } from '@/lib/i18n/config'

type Props = {
  locale: Locale
}

export async function ServicesPage({ locale }: Props) {
  const t = await getTranslations({ locale, namespace: 'services' })
  const tCommon = await getTranslations({ locale, namespace: 'common' })

  const tPortfolio = await getTranslations({ locale, namespace: 'portfolio' })

  // Each service links to the portfolio project that proves it.
  // Flooring has no project yet, so it renders text-only (no stand-in photo).
  const portfolioPath = locale === 'ro' ? '/portofoliu' : `/${locale}/portfolio`

  const services: {
    key: string
    title: string
    description: string
    wood: string
    project: { slug: string; image: string } | null
  }[] = [
    {
      key: 'stairs',
      title: t('list.stairs.title'),
      description: t('list.stairs.description'),
      wood: t('list.stairs.wood'),
      project: { slug: 'scari-lemn-masiv', image: '/images/portfolio/scari-lemn-masiv.jpg' },
    },
    {
      key: 'furniture',
      title: t('list.furniture.title'),
      description: t('list.furniture.description'),
      wood: t('list.furniture.wood'),
      project: { slug: 'mobilier-lemn-masiv', image: '/images/portfolio/mobilier-lemn-masiv.jpg' },
    },
    {
      key: 'flooring',
      title: t('list.flooring.title'),
      description: t('list.flooring.description'),
      wood: t('list.flooring.wood'),
      project: null,
    },
    {
      key: 'terraces',
      title: t('list.terraces.title'),
      description: t('list.terraces.description'),
      wood: t('list.terraces.wood'),
      project: { slug: 'balcon-lemn', image: '/images/portfolio/balcon.jpg' },
    },
    {
      key: 'restoration',
      title: t('list.restoration.title'),
      description: t('list.restoration.description'),
      wood: t('list.restoration.wood'),
      project: { slug: 'casa-utu', image: '/images/portfolio/casa-utu.jpg' },
    },
    {
      key: 'cladding',
      title: t('list.cladding.title'),
      description: t('list.cladding.description'),
      wood: t('list.cladding.wood'),
      project: { slug: 'placari-lemn-masiv', image: '/images/portfolio/placari-lemn-masiv.jpg' },
    },
  ]

  const processSteps = [
    {
      step: 1,
      title: t('process.steps.consultation.title'),
      description: t('process.steps.consultation.description'),
    },
    {
      step: 2,
      title: t('process.steps.design.title'),
      description: t('process.steps.design.description'),
    },
    {
      step: 3,
      title: t('process.steps.crafting.title'),
      description: t('process.steps.crafting.description'),
    },
    {
      step: 4,
      title: t('process.steps.delivery.title'),
      description: t('process.steps.delivery.description'),
    },
  ]

  return (
    <>
      <Header locale={locale} />

      <main className="pt-20 md:pt-24">
        {/* Page Hero */}
        <section className="py-section md:py-section-lg bg-hover">
          <Container>
            <div className="max-w-3xl">
              <FadeIn>
                <h1 className="font-display text-h1 text-charcoal mb-6">
                  {t('hero.title')}
                </h1>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p className="text-stone text-body-lg max-w-xl">
                  {t('hero.subtitle')}
                </p>
              </FadeIn>
            </div>
          </Container>
        </section>

        {/* Services List: each service shown with the work that proves it */}
        <section className="py-section-lg md:py-section-xl">
          <Container>
            <div className="space-y-24 md:space-y-32">
              {services.map((service, i) => {
                const flip = i % 2 === 1
                const text = (
                  <div className="max-w-xl">
                    <h2 className="font-display text-h2 text-charcoal mb-5 text-balance">
                      {service.title}
                    </h2>
                    <p className="text-stone text-body-lg">
                      {service.description}
                    </p>
                    <p className="mt-6 text-small text-stone">
                      <span className="font-medium text-charcoal">
                        {tPortfolio('project.woodType')}:
                      </span>{' '}
                      {service.wood}
                    </p>
                    {service.project && (
                      <NextLink
                        href={`${portfolioPath}/${service.project.slug}`}
                        className="group/link mt-8 inline-flex items-center gap-3 py-2 text-body font-medium text-charcoal hover:text-forest transition-colors duration-fast"
                      >
                        <span className="border-b border-charcoal/30 group-hover/link:border-forest transition-colors duration-fast">
                          {t('seeProject')}
                        </span>
                        <svg
                          className="w-4 h-4 transition-transform duration-medium ease-smooth group-hover/link:translate-x-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14m-6-6 6 6-6 6" />
                        </svg>
                      </NextLink>
                    )}
                  </div>
                )

                if (!service.project) {
                  return (
                    <FadeIn key={service.key}>
                      <div className="lg:grid lg:grid-cols-2 lg:gap-20">
                        <div className={flip ? 'lg:col-start-2' : ''}>{text}</div>
                      </div>
                    </FadeIn>
                  )
                }

                return (
                  <FadeIn key={service.key}>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
                      <NextLink
                        href={`${portfolioPath}/${service.project.slug}`}
                        tabIndex={-1}
                        aria-hidden="true"
                        className={`group relative block aspect-[4/3] overflow-hidden bg-border ${
                          flip ? 'lg:order-2' : ''
                        }`}
                      >
                        <Image
                          src={service.project.image}
                          alt=""
                          fill
                          className="object-cover transition-transform duration-slow ease-smooth group-hover:scale-105"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                      </NextLink>
                      <div className={flip ? 'lg:order-1' : ''}>{text}</div>
                    </div>
                  </FadeIn>
                )
              })}
            </div>
          </Container>
        </section>

        {/* Process */}
        <section className="py-section-lg md:py-section-xl bg-charcoal">
          <Container>
            <FadeIn>
              <h2 className="font-display text-h1 text-cream text-center mb-16 md:mb-20">
                {t('process.title')}
              </h2>
            </FadeIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
              {processSteps.map((step, i) => (
                <FadeIn key={step.step} delay={i * 0.1}>
                  <div className="text-center">
                    <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center border border-cream/30 rounded-full">
                      <span className="font-display text-h4 text-cream">
                        {step.step}
                      </span>
                    </div>
                    <h3 className="font-display text-h3 text-cream mb-3">
                      {step.title}
                    </h3>
                    <p className="text-cream/60">{step.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </Container>
        </section>

        {/* Personalization */}
        <section className="py-section-lg md:py-section-xl bg-cream">
          <Container>
            <div className="max-w-3xl mx-auto text-center">
              <FadeIn>
                <h2 className="font-display text-h1 text-charcoal mb-10">
                  {locale === 'ro'
                    ? 'Venim la dumneavoastră'
                    : locale === 'en'
                    ? 'We come to you'
                    : 'Wir kommen zu Ihnen'
                  }
                </h2>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p className="text-stone text-body-lg mb-8">
                  {locale === 'ro'
                    ? 'Călătorim la client pentru măsurători și discuții, astfel încât fiecare element să fie personalizat conform dorințelor și nevoilor dumneavoastră.'
                    : locale === 'en'
                    ? 'We travel to the client for measurements and discussions, so that each element is customized according to your wishes and needs.'
                    : 'Wir reisen zum Kunden für Messungen und Gespräche, damit jedes Element nach Ihren Wünschen und Bedürfnissen angepasst wird.'
                  }
                </p>
              </FadeIn>
              <FadeIn delay={0.15}>
                <p className="text-stone text-body-lg">
                  {locale === 'ro'
                    ? 'Oferim consultanță design și o gamă variată de opțiuni de culori și finisaje pentru a crea piesa perfectă pentru spațiul dumneavoastră.'
                    : locale === 'en'
                    ? 'We offer design consultancy and a wide range of color and finish options to create the perfect piece for your space.'
                    : 'Wir bieten Designberatung und eine breite Palette von Farb- und Oberflächenoptionen, um das perfekte Stück für Ihren Raum zu schaffen.'
                  }
                </p>
              </FadeIn>
            </div>
          </Container>
        </section>

        {/* CTA */}
        <section className="py-section-lg md:py-section-xl bg-charcoal">
          <Container>
            <div className="max-w-2xl mx-auto text-center">
              <FadeIn>
                <h2 className="font-display text-h1 text-cream mb-8">
                  {locale === 'ro'
                    ? 'Să discutăm despre proiectul dumneavoastră'
                    : locale === 'en'
                    ? "Let's discuss your project"
                    : 'Lassen Sie uns über Ihr Projekt sprechen'
                  }
                </h2>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p className="text-cream/70 text-body-lg mb-12">
                  {locale === 'ro'
                    ? 'Suntem aici să transformăm viziunea dumneavoastră în realitate.'
                    : locale === 'en'
                    ? 'We are here to turn your vision into reality.'
                    : 'Wir sind hier, um Ihre Vision in die Realität umzusetzen.'
                  }
                </p>
              </FadeIn>
              <FadeIn delay={0.2}>
                <Button href="/contact" variant="outline-light" size="large">
                  {tCommon('getInTouch')}
                </Button>
              </FadeIn>
            </div>
          </Container>
        </section>
      </main>

      <Footer locale={locale} />
    </>
  )
}
