import { notFound } from 'next/navigation'
import Link from 'next/link'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { Reveal } from '@/components/motion/Reveal'
import { ProjectCard } from '@/components/sections/ProjectCard'
import { JsonLd } from '@/components/seo/JsonLd'
import { industries, getIndustry } from '@/content/industries'
import { getService } from '@/content/services'
import { getProject } from '@/content/projects'
import { getDictionary } from '@/content/dictionary'
import { isLocale, localizedPath, locales } from '@/lib/i18n'
import { buildMetadata } from '@/lib/seo'
import {
  graph,
  breadcrumbSchema,
  webPageSchema,
  faqSchema,
} from '@/lib/schema'

type PageProps = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    industries.map((ind) => ({ locale, slug: ind.slug })),
  )
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, slug } = await params
  const industry = getIndustry(slug)
  if (!isLocale(locale) || !industry) return {}

  return buildMetadata({
    locale,
    path: `/industries/${slug}`,
    titleIsAbsolute: true,
    title: industry.metaTitle,
    description: industry.metaDescription,
    imageAlt: `${industry.title[locale]} by Harsh Vaghela`,
    keywords: industry.keywords,
  })
}

export default async function IndustryPage({ params }: PageProps) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()

  const industry = getIndustry(slug)
  if (!industry) notFound()

  const dictionary = getDictionary(locale)

  const related = industry.relatedProjects
    .map((projectSlug) => getProject(projectSlug))
    .filter((project) => project !== undefined)

  const relatedServicesList = industry.relatedServices
    .map((sSlug) => getService(sSlug))
    .filter((s) => s !== undefined)

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            locale,
            path: `/industries/${slug}`,
            title: industry.metaTitle,
            description: industry.metaDescription,
          }),
          breadcrumbSchema(locale, [
            { name: 'Services', path: '/services' },
            { name: industry.title[locale], path: `/industries/${slug}` },
          ]),
          faqSchema(
            industry.faqs.map((faq) => ({
              question: faq.question[locale],
              answer: faq.answer[locale],
            })),
          ),
        )}
      />

      <section className="px-5 pt-32 pb-16 md:px-10 md:pt-[8.75rem] md:pb-24">
        <div className="shell">
          <Reveal y={12}>
            <p className="flex flex-wrap items-center gap-x-2 text-[11px] tracking-[0.18em] text-[var(--color-text-muted)] uppercase">
              <Link
                href={localizedPath(locale, '/services')}
                className="transition-colors hover:text-white"
              >
                {dictionary.nav.services}
              </Link>
              <span aria-hidden>/</span>
              <span>Industry Specialization</span>
            </p>
          </Reveal>

          <SplitHeading
            as="h1"
            immediate
            delay={0.12}
            className="mt-6 max-w-[18ch] font-serif text-[clamp(40px,5.6vw,88px)] leading-[1.02] font-light tracking-[-0.04em] md:max-w-[20ch]"
          >
            {industry.heading[locale]}
          </SplitHeading>

          <Reveal delay={0.35}>
            <p className="mt-8 max-w-[56ch] text-[1.0625rem] leading-[1.55] text-[var(--color-text-soft)] md:text-[1.1875rem]">
              {industry.intro[locale]}
            </p>
          </Reveal>
        </div>
      </section>

      {industry.sections.map((section) => (
        <section
          key={section.heading[locale]}
          className="border-t border-[var(--color-border)] px-5 py-16 md:px-10 md:py-20"
        >
          <div className="shell">
            <Reveal>
              <div className="grid gap-y-6 md:grid-cols-12 md:gap-x-12">
                <h2 className="font-serif text-[clamp(26px,3vw,36px)] leading-[1.1] font-light tracking-[-0.02em] md:col-span-4 md:max-w-[14ch]">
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

      {related.length ? (
        <section className="border-t border-[var(--color-border)] px-5 py-16 md:px-10 md:py-24">
          <div className="shell">
            <Reveal>
              <h2 className="font-serif text-[clamp(26px,3vw,40px)] leading-[1.05] font-light tracking-[-0.03em]">
                {dictionary.common.relatedWork}
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-y-12 md:grid-cols-2 md:gap-x-8">
              {related.map((project, index) => (
                <Reveal key={project.slug} delay={index * 0.06}>
                  <ProjectCard
                    project={project}
                    locale={locale}
                    dictionary={dictionary}
                    sizes="(max-width: 768px) 100vw, 45vw"
                    parallax={30}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section
        className="border-t border-[var(--color-border)] px-5 py-16 md:px-10 md:py-24"
        aria-labelledby="industry-faq-heading"
      >
        <div className="shell">
          <Reveal>
            <h2
              id="industry-faq-heading"
              className="max-w-[16ch] font-serif text-[clamp(32px,4.5vw,56px)] leading-[1.05] font-light tracking-[-0.03em]"
            >
              {dictionary.common.commonQuestions}
            </h2>
          </Reveal>

          <div className="mt-12 border-t border-[var(--color-border)] md:mt-16">
            {industry.faqs.map((faq) => (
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

      {relatedServicesList.length ? (
        <section className="border-t border-[var(--color-border)] px-5 py-16 md:px-10 md:py-20">
          <div className="shell">
            <Reveal>
              <h2 className="text-[11px] tracking-[0.18em] text-[var(--color-text-muted)] uppercase">
                {dictionary.common.servicesMentioned}
              </h2>
            </Reveal>

            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
              {relatedServicesList.map((serviceItem) => (
                <li key={serviceItem.slug}>
                  <Link
                    href={localizedPath(locale, `/services/${serviceItem.slug}`)}
                    className="group relative inline-block pb-1 font-serif text-[clamp(20px,2vw,26px)] leading-[1.2] font-light text-[var(--color-text-soft)] transition-colors hover:text-white"
                  >
                    {serviceItem.title[locale]}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-out group-hover:scale-x-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="px-5 pb-16 md:px-10 md:pb-32">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col items-start gap-6 border-t border-[var(--color-border)] pt-12 md:flex-row md:items-center md:justify-between md:gap-10 md:pt-16">
              <p className="font-serif text-[clamp(22px,2.4vw,32px)] leading-[1.15] font-light tracking-[-0.02em] md:max-w-[28ch]">
                <span className="text-white">
                  Have an industry project in mind?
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
