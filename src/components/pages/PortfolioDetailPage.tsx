import Image from 'next/image'
import NextLink from 'next/link'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { FadeIn } from '@/components/ui/FadeIn'
import { Link } from '@/lib/i18n/routing'
import { CONTACT } from '@/lib/constants'
import { PortfolioBreadcrumbJsonLd } from '@/components/seo/JsonLd'
import type { Locale } from '@/lib/i18n/config'

type Props = {
  locale: Locale
  slug: string
}

// Temporary static data - will be replaced with Sanity
const projects: Record<
  string,
  {
    title: Record<Locale, string>
    description: Record<Locale, string>
    woodType: Record<Locale, string>
    images: string[]
    details: Record<Locale, string[]>
  }
> = {
  'casa-utu': {
    title: {
      ro: 'Casa Utu',
      en: 'Utu House',
      de: 'Utu Haus',
    },
    description: {
      ro: 'Construcție din lemn vechi masiv de brad, realizată cu atenție la fiecare detaliu. Un proiect care demonstrează că tradiția și confortul modern pot coexista armonios în mijlocul naturii.',
      en: 'Old solid fir wood construction, crafted with attention to every detail. A project that demonstrates that tradition and modern comfort can coexist harmoniously in the midst of nature.',
      de: 'Bau aus altem massivem Tannenholz, mit Liebe zum Detail gefertigt. Ein Projekt, das zeigt, dass Tradition und moderner Komfort harmonisch inmitten der Natur koexistieren können.',
    },
    woodType: {
      ro: 'Lemn rășinos',
      en: 'Resinous wood',
      de: 'Nadelholz',
    },
    images: [
      '/images/portfolio/casa-utu/01.jpg',
      '/images/portfolio/casa-utu/02.jpg',
      '/images/portfolio/casa-utu/03.jpg',
      '/images/portfolio/casa-utu/04.jpg',
      '/images/portfolio/casa-utu/05.jpg',
    ],
    details: {
      ro: [
        'Structură din lemn masiv de brad',
        'Finisaje naturale rezistente la intemperii',
        'Design personalizat în armonie cu natura',
      ],
      en: [
        'Solid fir wood structure',
        'Weather-resistant natural finishes',
        'Custom design in harmony with nature',
      ],
      de: [
        'Massivholzstruktur aus Tanne',
        'Wetterbeständige natürliche Oberflächen',
        'Individuelles Design im Einklang mit der Natur',
      ],
    },
  },
  'scari-lemn-masiv': {
    title: {
      ro: 'Scări lemn masiv',
      en: 'Solid Wood Stairs',
      de: 'Massivholztreppe',
    },
    description: {
      ro: 'Scară din stejar masiv cu trepte curbate la bază, realizată cu precizie și atenție la detaliu, pentru a pune în valoare frumusețea lemnului.',
      en: 'Solid oak staircase with curved steps at the base, crafted with precision and attention to detail, to highlight the beauty of the wood.',
      de: 'Treppe aus Massiveiche mit geschwungenen Stufen an der Basis, mit Präzision und Liebe zum Detail gefertigt, um die Schönheit des Holzes hervorzuheben.',
    },
    woodType: {
      ro: 'Stejar masiv',
      en: 'Solid oak',
      de: 'Massiveiche',
    },
    images: [
      '/images/portfolio/scari-lemn-masiv/02.jpg',
      '/images/portfolio/scari-lemn-masiv/03.jpg',
      '/images/portfolio/scari-lemn-masiv/05.jpg',
      '/images/portfolio/scari-lemn-masiv/06.jpg',
      '/images/portfolio/scari-lemn-masiv/07.jpg',
      '/images/portfolio/scari-lemn-masiv/08.jpg',
      '/images/portfolio/scari-lemn-masiv/09.jpg',
      '/images/portfolio/scari-lemn-masiv/10.jpg',
      '/images/portfolio/scari-lemn-masiv/04.jpg',
      '/images/portfolio/scari-lemn-masiv/01.jpg',
    ],
    details: {
      ro: [
        'Trepte din stejar masiv cu curbură elegantă',
        'Finisaj cu lac satinat, rezistent la uzură, lovituri și zgârieturi',
        'Montaj și ajustare la fața locului',
      ],
      en: [
        'Solid oak steps with elegant curve',
        'Satin lacquer finish, resistant to wear, impacts and scratches',
        'On-site installation and adjustment',
      ],
      de: [
        'Massivholzstufen aus Eiche mit eleganter Krümmung',
        'Satin-Lackierung, beständig gegen Abnutzung, Stöße und Kratzer',
        'Installation und Anpassung vor Ort',
      ],
    },
  },
  'masa-stejar': {
    title: {
      ro: 'Masă din stejar',
      en: 'Oak Table',
      de: 'Eichentisch',
    },
    description: {
      ro: 'O masă impunătoare din stejar masiv, unde fibra naturală a lemnului este protagonista. Grosimea blatului și finisajul cu ulei Rubio Monocoat evidențiază caracterul unic al fiecărei piese.',
      en: 'An imposing solid oak table where the natural grain of the wood is the protagonist. The thickness of the top and the Rubio Monocoat oil finish highlight the unique character of each piece.',
      de: 'Ein imposanter Massivholztisch aus Eiche, bei dem die natürliche Maserung des Holzes im Mittelpunkt steht. Die Dicke der Platte und das Rubio Monocoat Ölfinish betonen den einzigartigen Charakter jedes Stücks.',
    },
    woodType: {
      ro: 'Stejar masiv',
      en: 'Solid oak',
      de: 'Massiveiche',
    },
    images: [
      '/images/portfolio/masa-stejar/01.jpg',
      '/images/portfolio/masa-stejar/02.jpg',
      '/images/portfolio/masa-stejar/03.jpg',
      '/images/portfolio/masa-stejar/04.jpg',
      '/images/portfolio/masa-stejar/05.jpg',
      '/images/portfolio/masa-stejar/06.jpg',
      '/images/portfolio/masa-stejar/07.jpg',
      '/images/portfolio/masa-stejar/08.jpg',
      '/images/portfolio/masa-stejar/09.jpg',
      '/images/portfolio/masa-stejar/10.jpg',
      '/images/portfolio/masa-stejar/11.jpg',
    ],
    details: {
      ro: [
        'Blat masiv din stejar cu fibră vizibilă',
        'Finisaj cu ulei Rubio Monocoat',
        'Picioare din metal pentru contrast modern',
      ],
      en: [
        'Solid oak top with visible grain',
        'Rubio Monocoat oil finish',
        'Metal legs for modern contrast',
      ],
      de: [
        'Massive Eichenplatte mit sichtbarer Maserung',
        'Rubio Monocoat Ölfinish',
        'Metallbeine für modernen Kontrast',
      ],
    },
  },
  'balcon-lemn': {
    title: {
      ro: 'Balcon din lemn',
      en: 'Wooden Balcony',
      de: 'Holzbalkon',
    },
    description: {
      ro: 'Balustradă și structură de balcon din lemn masiv, integrată armonios în arhitectura casei. Lemnul tratată asigură durabilitate și estetică pe termen lung.',
      en: 'Solid wood balcony railing and structure, harmoniously integrated into the house architecture. Treated wood ensures long-term durability and aesthetics.',
      de: 'Balkongeländer und -struktur aus Massivholz, harmonisch in die Hausarchitektur integriert. Behandeltes Holz gewährleistet Langlebigkeit und Ästhetik.',
    },
    woodType: {
      ro: 'Lemn rășinos',
      en: 'Resinous wood',
      de: 'Nadelholz',
    },
    images: [
      '/images/portfolio/balcon/01.jpg',
      '/images/portfolio/balcon/02.jpg',
      '/images/portfolio/balcon/03.jpg',
      '/images/portfolio/balcon/04.jpg',
    ],
    details: {
      ro: [
        'Balustradă din lemn masiv tratat',
        'Structură rezistentă la intemperii',
        'Design tradițional cu adaptare modernă',
      ],
      en: [
        'Treated solid wood railing',
        'Weather-resistant structure',
        'Traditional design with modern adaptation',
      ],
      de: [
        'Geländer aus behandeltem Massivholz',
        'Wetterbeständige Struktur',
        'Traditionelles Design mit moderner Anpassung',
      ],
    },
  },
  'gard-lemn-rasinos': {
    title: {
      ro: 'Gard din lemn rășinos',
      en: 'Resinous Wood Fence',
      de: 'Nadelholzzaun',
    },
    description: {
      ro: 'Gard din lemn rășinos, realizat cu atenție la detalii și proiectat pentru rezistență în timp. Fiecare element este tratat pentru a face față condițiilor meteorologice.',
      en: 'Resinous wood fence, crafted with attention to detail and designed for durability. Each element is treated to withstand weather conditions.',
      de: 'Nadelholzzaun, mit Liebe zum Detail gefertigt und für Langlebigkeit konzipiert. Jedes Element ist behandelt, um Witterungseinflüssen standzuhalten.',
    },
    woodType: {
      ro: 'Lemn rășinos',
      en: 'Resinous wood',
      de: 'Nadelholz',
    },
    images: [
      '/images/portfolio/gard-lemn-rasinos/01.jpg',
      '/images/portfolio/gard-lemn-rasinos/02.jpg',
      '/images/portfolio/gard-lemn-rasinos/03.jpg',
      '/images/portfolio/gard-lemn-rasinos/04.jpg',
      '/images/portfolio/gard-lemn-rasinos/05.jpg',
      '/images/portfolio/gard-lemn-rasinos/06.jpg',
    ],
    details: {
      ro: [
        'Lemn rășinos tratat pentru exterior',
        'Structură rezistentă la intemperii',
        'Design tradițional cu finisaje moderne',
      ],
      en: [
        'Treated resinous wood for outdoor use',
        'Weather-resistant structure',
        'Traditional design with modern finishes',
      ],
      de: [
        'Behandeltes Nadelholz für den Außenbereich',
        'Wetterbeständige Struktur',
        'Traditionelles Design mit modernen Oberflächen',
      ],
    },
  },
  'ponton-bangkirai': {
    title: {
      ro: 'Ponton din lemn de Bangkirai',
      en: 'Bangkirai Wood Pontoon',
      de: 'Steg aus Bangkirai-Holz',
    },
    description: {
      ro: 'Lemn dur și rezistent la umezeală, plăci striate cu aderență bună, pasarelă de acces și iluminare încastrată în podea. Un ponton solid și elegant, cu o culoare caldă care se potrivește perfect cu peisajul lacului.',
      en: 'Hard, moisture-resistant wood, ribbed boards with good grip, an access walkway and lighting built into the deck. A solid, elegant pontoon whose warm color fits the lake scenery perfectly.',
      de: 'Hartes, feuchtigkeitsbeständiges Holz, geriffelte Dielen mit gutem Halt, ein Zugangssteg und in den Boden eingelassene Beleuchtung. Eine solide, elegante Anlage, deren warme Farbe perfekt zur Seelandschaft passt.',
    },
    woodType: {
      ro: 'Lemn de Bangkirai',
      en: 'Bangkirai wood',
      de: 'Bangkirai-Holz',
    },
    images: [
      '/images/portfolio/ponton-bangkirai/01.jpg',
      '/images/portfolio/ponton-bangkirai/02.jpg',
      '/images/portfolio/ponton-bangkirai/03.jpg',
      '/images/portfolio/ponton-bangkirai/04.jpg',
      '/images/portfolio/ponton-bangkirai/05.jpg',
      '/images/portfolio/ponton-bangkirai/06.jpg',
    ],
    details: {
      ro: [
        'Lemn de Bangkirai, dur și rezistent la umezeală',
        'Plăci striate cu aderență bună',
        'Pasarelă de acces și iluminare încastrată în podea',
      ],
      en: [
        'Hard, moisture-resistant Bangkirai wood',
        'Ribbed boards with good grip',
        'Access walkway and lighting built into the deck',
      ],
      de: [
        'Hartes, feuchtigkeitsbeständiges Bangkirai-Holz',
        'Geriffelte Dielen mit gutem Halt',
        'Zugangssteg und in den Boden eingelassene Beleuchtung',
      ],
    },
  },
  'masa-stejar-masiv': {
    title: {
      ro: 'Masă din lemn masiv de stejar',
      en: 'Solid Oak Wood Table',
      de: 'Tisch aus massiver Eiche',
    },
    description: {
      ro: 'Blat din lemn masiv, cu colțuri rotunjite și fibră naturală, pus în valoare de finisaj. Structura de dedesubt are traverse metalice de rigidizare, iar picioarele metalice negre îi dau un aspect modern și stabil. Potrivită pentru terasă sau interior.',
      en: 'Solid wood top with rounded corners and natural grain, enhanced by the finish. The underside has metal stiffening bars, and the black metal legs give it a modern, stable look. Suitable for a terrace or indoors.',
      de: 'Massivholzplatte mit abgerundeten Ecken und natürlicher Maserung, die durch das Finish zur Geltung kommt. Auf der Unterseite sorgen Metalltraversen für Steifigkeit, und die schwarzen Metallbeine geben dem Tisch ein modernes, stabiles Aussehen. Für Terrasse oder Innenraum geeignet.',
    },
    woodType: {
      ro: 'Stejar masiv',
      en: 'Solid oak',
      de: 'Massiveiche',
    },
    images: [
      '/images/portfolio/masa-stejar-masiv/01.jpg',
      '/images/portfolio/masa-stejar-masiv/02.jpg',
      '/images/portfolio/masa-stejar-masiv/03.jpg',
      '/images/portfolio/masa-stejar-masiv/04.jpg',
      '/images/portfolio/masa-stejar-masiv/05.jpg',
      '/images/portfolio/masa-stejar-masiv/06.jpg',
    ],
    details: {
      ro: [
        'Blat din stejar masiv cu colțuri rotunjite',
        'Traverse metalice de rigidizare',
        'Picioare metalice negre',
      ],
      en: [
        'Solid oak top with rounded corners',
        'Metal stiffening bars',
        'Black metal legs',
      ],
      de: [
        'Massive Eichenplatte mit abgerundeten Ecken',
        'Metalltraversen zur Versteifung',
        'Schwarze Metallbeine',
      ],
    },
  },
  'terasa-balustrada': {
    title: {
      ro: 'Terasă cu balustradă din lemn',
      en: 'Wooden Terrace with Railing',
      de: 'Holzterrasse mit Geländer',
    },
    description: {
      ro: 'Terasă cu balustradă din lemn, mână curentă lată și bare orizontale. Lemnul este tratat cu lazură, care îi dă o culoare caldă, roșcată, și îl protejează în timp contra intemperiilor și razelor UV. O soluție solidă și elegantă pentru balcon sau terasă.',
      en: 'Terrace with a wooden railing with a wide handrail and horizontal bars. The wood is treated with a stain that gives it a warm reddish tone and protects it over time against weather conditions and UV rays. A solid, elegant solution for a balcony or terrace.',
      de: 'Terrasse mit Holzgeländer, breitem Handlauf und waagerechten Streben. Das Holz ist mit einer Lasur behandelt, die ihm einen warmen, rötlichen Ton verleiht und es dauerhaft vor Witterung und UV-Strahlen schützt. Eine solide, elegante Lösung für Balkon oder Terrasse.',
    },
    woodType: {
      ro: 'Lemn rășinos, nuanță cireș',
      en: 'Resinous wood, cherry color',
      de: 'Nadelholz, Kirschton',
    },
    images: [
      '/images/portfolio/terasa-balustrada/01.jpg',
      '/images/portfolio/terasa-balustrada/02.jpg',
      '/images/portfolio/terasa-balustrada/03.jpg',
      '/images/portfolio/terasa-balustrada/04.jpg',
      '/images/portfolio/terasa-balustrada/05.jpg',
    ],
    details: {
      ro: [
        'Balustradă cu mână curentă lată',
        'Bare orizontale din lemn',
        'Lazură cu protecție la intemperii și raze UV',
      ],
      en: [
        'Railing with a wide handrail',
        'Horizontal wooden bars',
        'Stain that protects against weather and UV rays',
      ],
      de: [
        'Geländer mit breitem Handlauf',
        'Waagerechte Holzstreben',
        'Lasur zum Schutz vor Witterung und UV-Strahlen',
      ],
    },
  },
  'mobilier-lemn-masiv': {
    title: {
      ro: 'Mobilier din lemn masiv',
      en: 'Solid Wood Furniture',
      de: 'Massivholzmöbel',
    },
    description: {
      ro: 'Piese de mobilier din lemn masiv, incluzând bancă și mască de calorifer, realizate la comandă. Fiecare piesă este gândită pentru a se integra perfect în spațiul dumneavoastră.',
      en: 'Solid wood furniture pieces, including bench and radiator cover, custom made. Each piece is designed to integrate perfectly into your space.',
      de: 'Massivholzmöbel, einschließlich Bank und Heizkörperverkleidung, nach Maß gefertigt. Jedes Stück ist so konzipiert, dass es sich perfekt in Ihren Raum einfügt.',
    },
    woodType: {
      ro: 'Stejar masiv',
      en: 'Solid oak',
      de: 'Massiveiche',
    },
    images: [
      '/images/portfolio/mobilier-lemn-masiv/01.jpg',
      '/images/portfolio/mobilier-lemn-masiv/02.jpg',
      '/images/portfolio/mobilier-lemn-masiv/03.jpg',
      '/images/portfolio/mobilier-lemn-masiv/04.jpg',
      '/images/portfolio/mobilier-lemn-masiv/05.jpg',
      '/images/portfolio/mobilier-lemn-masiv/06.jpg',
      '/images/portfolio/mobilier-lemn-masiv/07.jpg',
      '/images/portfolio/mobilier-lemn-masiv/08.jpg',
      '/images/portfolio/mobilier-lemn-masiv/09.jpg',
    ],
    details: {
      ro: [
        'Bancă din lemn masiv',
        'Mască calorifer din stejar',
        'Finisaje personalizate conform cerințelor',
      ],
      en: [
        'Solid wood bench',
        'Oak radiator cover',
        'Custom finishes according to requirements',
      ],
      de: [
        'Bank aus Massivholz',
        'Heizkörperverkleidung aus Eiche',
        'Individuelle Oberflächen nach Anforderung',
      ],
    },
  },
  'placari-lemn-masiv': {
    title: {
      ro: 'Placări lemn masiv',
      en: 'Solid Wood Cladding',
      de: 'Massivholzverkleidung',
    },
    description: {
      ro: 'Personalizăm spațiile cu lemn masiv, finisat conform solicitărilor Clientului.',
      en: 'We personalize spaces with solid wood, finished according to the Client\'s requirements.',
      de: 'Wir personalisieren Räume mit Massivholz, nach den Wünschen des Kunden veredelt.',
    },
    woodType: {
      ro: 'Stejar masiv',
      en: 'Solid oak',
      de: 'Massiveiche',
    },
    images: [
      '/images/portfolio/placari-lemn-masiv/01.jpg',
      '/images/portfolio/placari-lemn-masiv/02.jpg',
      '/images/portfolio/placari-lemn-masiv/03.jpg',
      '/images/portfolio/placari-lemn-masiv/04.jpg',
      '/images/portfolio/placari-lemn-masiv/05.jpg',
      '/images/portfolio/placari-lemn-masiv/06.jpg',
      '/images/portfolio/placari-lemn-masiv/07.jpg',
      '/images/portfolio/placari-lemn-masiv/08.jpg',
      '/images/portfolio/placari-lemn-masiv/09.jpg',
      '/images/portfolio/placari-lemn-masiv/11.jpg',
    ],
    details: {
      ro: [
        'Placări din lemn masiv de stejar antichizat',
        'Finisaje personalizate conform solicitărilor',
        'Montaj profesional la fața locului',
      ],
      en: [
        'Antiqued solid oak wood cladding',
        'Custom finishes according to requirements',
        'Professional on-site installation',
      ],
      de: [
        'Verkleidung aus antikisierter massiver Eiche',
        'Individuelle Oberflächen nach Anforderung',
        'Professionelle Montage vor Ort',
      ],
    },
  },
}

const projectSlugs = Object.keys(projects)

function getAdjacentProjects(currentSlug: string, locale: Locale) {
  const currentIndex = projectSlugs.indexOf(currentSlug)
  const prevIndex =
    currentIndex > 0 ? currentIndex - 1 : projectSlugs.length - 1
  const nextIndex =
    currentIndex < projectSlugs.length - 1 ? currentIndex + 1 : 0

  return {
    prev: {
      slug: projectSlugs[prevIndex],
      title: projects[projectSlugs[prevIndex]].title[locale],
    },
    next: {
      slug: projectSlugs[nextIndex],
      title: projects[projectSlugs[nextIndex]].title[locale],
    },
  }
}

export async function PortfolioDetailPage({ locale, slug }: Props) {
  const project = projects[slug]

  if (!project) {
    notFound()
  }

  const t = await getTranslations({ locale, namespace: 'portfolio.project' })
  const tCommon = await getTranslations({ locale, namespace: 'common' })

  const { prev, next } = getAdjacentProjects(slug, locale)
  const portfolioPath = locale === 'ro' ? '/portofoliu' : '/portfolio'
  const localePrefix = locale === 'ro' ? '' : `/${locale}`

  return (
    <>
      <PortfolioBreadcrumbJsonLd
        locale={locale}
        projectTitle={project.title[locale]}
        projectSlug={slug}
      />
      <Header transparent locale={locale} />

      <main>
        {/* Cinematic Hero */}
        <section className="relative h-[70vh] min-h-[600px] flex items-end overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src={project.images[0]}
              alt={project.title[locale]}
              fill
              className="object-cover animate-ken-burns"
              // The photo covers a tall box on phones, so its width follows the height
              sizes="max(100vw, 94vh, 800px)"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />

          <Container className="relative z-10 pb-16 md:pb-20">
            <FadeIn immediate>
              <h1 className="font-display text-hero text-cream max-w-3xl text-balance">
                {project.title[locale]}
              </h1>
            </FadeIn>
            <FadeIn immediate delay={0.1}>
              <p className="text-cream text-body-lg mt-4">
                {project.woodType[locale]}
              </p>
            </FadeIn>
          </Container>
        </section>

        {/* Gallery */}
        {project.images.length > 1 && (
          <section className="py-section-lg md:py-section-xl bg-hover">
            <Container>
              <FadeIn>
                <h2 className="font-display text-h2 text-charcoal mb-10 md:mb-12">
                  {t('gallery')}
                </h2>
              </FadeIn>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {project.images.map((image, i) => {
                  // An odd set leads with a full-width photo so the grid closes evenly
                  const wide = i === 0 && project.images.length % 2 === 1
                  return (
                  <FadeIn
                    key={i}
                    delay={i * 0.1}
                    className={wide ? 'md:col-span-2' : undefined}
                  >
                    <div
                      className={`relative aspect-[4/3] overflow-hidden bg-border ${
                        wide ? 'md:aspect-[2/1]' : ''
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`${project.title[locale]} - ${i + 1}`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-slow"
                        sizes={wide ? '100vw' : '(max-width: 768px) 100vw, 50vw'}
                      />
                    </div>
                  </FadeIn>
                  )
                })}
              </div>
            </Container>
          </section>
        )}

        {/* Project Content */}
        <section className="py-section-lg md:py-section-xl bg-cream">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
              {/* Main content */}
              <div className="lg:col-span-7">
                {/* Breadcrumb */}
                <FadeIn>
                  <nav className="mb-12">
                    <Link
                      href="/portofoliu"
                      className="inline-flex items-center gap-2 text-stone hover:text-forest transition-colors duration-fast group"
                    >
                      <svg
                        className="w-4 h-4 transition-transform duration-fast group-hover:-translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M15 19l-7-7 7-7"
                        />
                      </svg>
                      {tCommon('backToPortfolio')}
                    </Link>
                  </nav>
                </FadeIn>

                {/* Description */}
                <FadeIn delay={0.1}>
                  <p className="text-charcoal text-body-lg leading-relaxed mb-12">
                    {project.description[locale]}
                  </p>
                </FadeIn>

                {/* Details */}
                {project.details[locale] && (
                  <FadeIn delay={0.2}>
                    <div className="border-t border-border pt-10">
                      <h2 className="font-display text-h3 text-charcoal mb-8">
                        {t('details')}
                      </h2>
                      <ul className="space-y-4">
                        {project.details[locale].map((detail, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-4 text-stone text-body-lg"
                          >
                            <span className="w-2 h-2 rounded-full bg-forest mt-2.5 flex-shrink-0" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </FadeIn>
                )}
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-5">
                <FadeIn delay={0.15}>
                  <div className="bg-hover p-8 md:p-10 lg:sticky lg:top-32">
                    <h3 className="font-display text-h3 text-charcoal mb-6">
                      {t('interestedTitle')}
                    </h3>
                    <p className="text-stone mb-8">{t('interestedText')}</p>
                    <Button href="/contact" variant="primary" className="w-full">
                      {tCommon('getInTouch')}
                    </Button>

                    <div className="mt-8 pt-8 border-t border-border">
                      <p className="text-small text-stone mb-2">
                        {locale === 'ro'
                          ? 'Sau sunați direct:'
                          : locale === 'en'
                          ? 'Or call directly:'
                          : 'Oder rufen Sie direkt an:'
                        }
                      </p>
                      <a
                        href={`tel:${CONTACT.phones[1].tel}`}
                        className="text-charcoal font-display text-h4 hover:text-forest transition-colors duration-fast"
                      >
                        {CONTACT.phones[1].number}
                      </a>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </Container>
        </section>

        {/* Project Navigation */}
        <section className="border-t border-border">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {/* Previous */}
            <NextLink
              href={`${localePrefix}${portfolioPath}/${prev.slug}`}
              className="group relative py-8 sm:py-12 md:py-16 px-6 md:px-12 hover:bg-hover transition-colors duration-medium"
            >
              <div className="max-w-md">
                <p className="text-small text-stone mb-2 flex items-center gap-2">
                  <svg
                    className="w-4 h-4 transition-transform duration-fast group-hover:-translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                  {locale === 'ro'
                    ? 'Proiect anterior'
                    : locale === 'en'
                    ? 'Previous project'
                    : 'Vorheriges Projekt'
                  }
                </p>
                <h3 className="font-display text-h3 text-balance text-charcoal group-hover:text-forest transition-colors duration-fast">
                  {prev.title}
                </h3>
              </div>
            </NextLink>

            {/* Next */}
            <NextLink
              href={`${localePrefix}${portfolioPath}/${next.slug}`}
              className="group relative py-8 sm:py-12 md:py-16 px-6 md:px-12 text-right border-t sm:border-t-0 sm:border-l border-border hover:bg-hover transition-colors duration-medium"
            >
              <div className="max-w-md ml-auto">
                <p className="text-small text-stone mb-2 flex items-center justify-end gap-2">
                  {locale === 'ro'
                    ? 'Proiect următor'
                    : locale === 'en'
                    ? 'Next project'
                    : 'Nächstes Projekt'
                  }
                  <svg
                    className="w-4 h-4 transition-transform duration-fast group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </p>
                <h3 className="font-display text-h3 text-balance text-charcoal group-hover:text-forest transition-colors duration-fast">
                  {next.title}
                </h3>
              </div>
            </NextLink>
          </div>
        </section>
      </main>

      <Footer locale={locale} />
    </>
  )
}

export function getProjectSlugs() {
  return Object.keys(projects)
}

export function getProjectMeta(slug: string, locale: Locale) {
  const project = projects[slug]
  if (!project) return null

  return {
    title: project.title[locale],
    description: project.description[locale],
  }
}
