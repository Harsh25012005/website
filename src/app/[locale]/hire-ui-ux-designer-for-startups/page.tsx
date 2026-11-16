import { notFound } from 'next/navigation'
import Link from 'next/link'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { Reveal } from '@/components/motion/Reveal'
import { JsonLd } from '@/components/seo/JsonLd'
import {
  startupsIntro,
  startupsSections,
  startupsFaqs,
} from '@/content/local'
import { services } from '@/content/services'
import { site } from '@/content/site'
import { getDictionary } from '@/content/dictionary'
import { isLocale, localizedPath } from '@/lib/i18n'
import { buildMetadata } from '@/lib/seo'
import {
  graph,
  breadcrumbSchema,
  professionalServiceSchema,
  webPageSchema,
  faqSchema,
} from '@/lib/schema'

type PageProps = { params: Promise<{ locale: string }> }

const PATH = '/hire-ui-ux-designer-for-startups'

const TITLE = 'Hire UI/UX Designer for Startups | Harsh Vaghela'
const DESCRIPTION =
  'Hire a dedicated UI/UX designer for startups. Fast turnaround wireframes, Figma prototypes, and MVP front ends for early launch. Email me your project.'

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) return {}

  return buildMetadata({
    locale,
    path: PATH,
    titleIsAbsolute: true,
    title: TITLE,
    description: DESCRIPTION,
    imageAlt: `Hire ${site.name}, UI/UX designer for startups`,
    keywords: [
      'hire UI UX designer for startups',
      'startup product designer',
      'MVP designer for startups',
      'Figma startup designer',
      'freelance designer for founders',
    ],
  })
}

export default async function HireStartupsPage({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const dictionary = getDictionary(locale)

  return (
    <>
      <JsonLd
        data={graph(
          professionalServiceSchema(),
          webPageSchema({
            locale,
            path: PATH,
            title: TITLE,
            description: DESCRIPTION,
          }),
          breadcrumbSchema(locale, [
            { name: 'Hire UI/UX Designer for Startups', path: PATH },
          ]),
          faqSchema(
            startupsFaqs.map((faq) => ({
              question: faq.question[locale],
              answer: faq.answer[locale],
            })),
          ),
        )}
      />

      <section className="px-5 pt-32 pb-16 md:px-10 md:pt-[8.75rem] md:pb-24">
        <div className="shell">
          <Reveal y={12}>
            <p className="text-[11px] tracking-[0.18em] text-[var(--color-text-muted)] uppercase">
              Startups · Founders · MVPs
            </p>
          </Reveal>

          <SplitHeading
            as="h1"
            immediate
            delay={0.12}
            className="mt-6 max-w-[18ch] font-serif text-[clamp(40px,5.6vw,88px)] leading-[1.02] font-light tracking-[-0.04em]"
          >
            Hire a freelance UI/UX designer for your startup
          </SplitHeading>

          <Reveal delay={0.35}>
            <p className="mt-8 max-w-[56ch] text-[1.0625rem] leading-[1.55] text-[var(--color-text-soft)] md:text-[1.1875rem]">
              {startupsIntro[locale]}
            </p>
          </Reveal>
        </div>
      </section>

      {startupsSections.map((section) => (
        <section
          key={section.heading[locale]}
          className="border-t border-[var(--color-border)] px-5 py-16 md:px-10 md:py-20"
        >
          <div className="shell">
            <Reveal>
              <div className="grid gap-y-6 md:grid-cols-12 md:gap-x-12">
                <h2 className="font-serif text-[clamp(26px,3vw,36px)] leading-[1.1] font-light tracking-[-0.02em] md:col-span-4 md:max-w-[16ch]">
                  {section.heading[locale]}
                </h2>

                <div className="space-y-4 text-[1.0625rem] leading-[1.6] text-[var(--color-text-soft)] md:col-span-7 md:col-start-6 md:max-w-[56ch] md:text-[1.125rem]">
                  {section.paragraphs[locale].map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="border-t border-[var(--color-border)] px-5 py-16 md:px-10 md:py-20">
        <div className="shell">
          <Reveal>
            <h2 className="max-w-[20ch] font-serif text-[clamp(26px,3vw,40px)] leading-[1.05] font-light tracking-[-0.03em]">
              Relevant services for early-stage teams
            </h2>
          </Reveal>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {services
              .filter((s) =>
                [
                  'ux-strategy',
                  'saas-product-design',
                  'mvp-development',
                  'ui-design-for-conversion',
                  'dashboard-ux-design',
                  'figma-to-react',
                ].includes(s.slug),
              )
              .map((service) => (
                <li key={service.slug}>
                  <Link
                    href={localizedPath(locale, `/services/${service.slug}`)}
                    className="group block rounded-xl border border-[var(--color-border)] p-5 transition-colors hover:border-white/40"
                  >
                    <p className="text-[11px] tracking-[0.18em] text-[var(--color-text-muted)] uppercase">
                      {service.number}
                    </p>
                    <h3 className="mt-2 font-serif text-[20px] leading-[1.2] font-light text-[var(--color-text-soft)] group-hover:text-white">
                      {service.title[locale]}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.5] text-[var(--color-text-muted)] line-clamp-2">
                      {service.description[locale]}
                    </p>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <section
        className="border-t border-[var(--color-border)] px-5 py-16 md:px-10 md:py-24"
        aria-labelledby="startups-faq-heading"
      >
        <div className="shell">
          <Reveal>
            <h2
              id="startups-faq-heading"
              className="max-w-[16ch] font-serif text-[clamp(32px,4.5vw,56px)] leading-[1.05] font-light tracking-[-0.03em]"
            >
              {dictionary.common.commonQuestions}
            </h2>
          </Reveal>

          <div className="mt-12 border-t border-[var(--color-border)] md:mt-16">
            {startupsFaqs.map((faq) => (
              <Reveal key={faq.question[locale]}>
                <details className="group border-b border-[var(--color-border)]">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-[1.0625rem] leading-[1.4] text-[var(--color-text)] transition-colors hover:text-white md:py-8 md:text-[1.1875rem] [&::-webkit-details-marker]:hidden">
                    <h3 className="max-w-[46ch] font-normal">
                      {faq.question[locale]}
                    </h3>
                    <span
                      aria-hidden
                      className="mt-1 shrink-0 text-[var(--color-text-muted)] transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-[62ch] pb-6 text-[15px] leading-[1.6] text-[var(--color-text-muted)] md:pb-8 md:text-[1.0625rem]">
                    {faq.answer[locale]}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 md:px-10 md:pb-32">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col items-start gap-6 border-t border-[var(--color-border)] pt-12 md:flex-row md:items-center md:justify-between md:gap-10 md:pt-16">
              <p className="font-serif text-[clamp(22px,2.4vw,32px)] leading-[1.15] font-light tracking-[-0.02em] md:max-w-[28ch]">
                <span className="text-white">
                  Ready to launch your startup’s interface?
                </span>
              </p>
              <Link
                href={localizedPath(locale, '/contact')}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white bg-white px-6 text-[15px] leading-none text-black transition-colors duration-200 hover:bg-transparent hover:text-white"
              >
                {dictionary.cta.label}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
