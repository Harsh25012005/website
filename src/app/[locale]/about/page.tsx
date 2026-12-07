import Image from 'next/image'
import { notFound } from 'next/navigation'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { Reveal } from '@/components/motion/Reveal'
import { aboutIntro, aboutChapters, skills, tools } from '@/content/about'
import { JsonLd } from '@/components/seo/JsonLd'
import { site, projectMailto } from '@/content/site'
import { getDictionary } from '@/content/dictionary'
import { isLocale } from '@/lib/i18n'
import { buildMetadata } from '@/lib/seo'
import {
  graph,
  breadcrumbSchema,
  personSchema,
  webPageSchema,
} from '@/lib/schema'

type PageProps = { params: Promise<{ locale: string }> }

// Previously "About — Harsh Vaghela", which the layout template turned into
// "About — Harsh Vaghela - Harsh Vaghela". The topic alone is what belongs here.
const TITLE = 'About Harsh Vaghela, UI/UX Designer in Ahmedabad'
const DESCRIPTION =
  'Harsh Vaghela is a freelance UI/UX and product designer in Ahmedabad, India, with 2+ years designing design systems, web UI, mobile app and SaaS products in Figma and building them in React and Next.js.'

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) return {}

  return buildMetadata({
    locale,
    path: '/about',
    title: TITLE,
    titleIsAbsolute: true,
    description: DESCRIPTION,
    imageAlt: `${site.name}, ${site.role[locale]} based in ${site.location[locale]}`,
    keywords: [
      'Harsh Vaghela',
      'UI/UX designer Ahmedabad',
      'freelance product designer',
      'design to code designer',
    ],
  })
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const dictionary = getDictionary(locale)

  return (
    <>
      {/* The one page besides home that restates Person in full: it is the
          document the entity is actually about, so the `AboutPage` node and the
          Person it describes need to sit in the same graph. Identical `@id`,
          identical values — no second entity is created. */}
      <JsonLd
        data={graph(
          personSchema(),
          webPageSchema({
            locale,
            path: '/about',
            title: TITLE,
            description: DESCRIPTION,
            type: 'AboutPage',
          }),
          breadcrumbSchema(locale, [{ name: 'About', path: '/about' }]),
        )}
      />

      {/* Intro: one short paragraph beside the portrait. The longer story
          sits below as three short cards rather than a wall of prose. */}
      <section className="relative px-5 pt-32 pb-12 md:px-10 md:pt-[8.75rem] md:pb-16">
        <div className="shell grid gap-10 md:grid-cols-12 md:items-center md:gap-x-12">
          <div className="md:col-span-8">
            <SplitHeading
              as="h1"
              immediate
              delay={0.1}
              className="max-w-[26ch] font-serif text-[clamp(30px,4vw,3.5rem)] leading-[1.1] font-light tracking-[-0.03em]"
            >
              {dictionary.pages.about.heading}
            </SplitHeading>

            <Reveal delay={0.3}>
              <p className="mt-8 max-w-[56ch] text-[1.0625rem] leading-[1.6] text-[var(--color-text-soft)] md:text-[1.125rem]">
                {aboutIntro[locale][0]}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
                <a
                  href={projectMailto}
                  className="inline-flex h-12 items-center rounded-full border border-white bg-white px-8 text-[15px] leading-none text-black transition-colors duration-200 hover:bg-transparent hover:text-white active:scale-[0.97]"
                >
                  {dictionary.cta.label}
                </a>
                <span className="text-[14px] text-[var(--color-text-muted)]">
                  {site.location[locale]}
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.4} className="md:col-span-4 md:justify-self-end">
            <Image
              src="/harsh.jpg"
              alt={dictionary.hero.photoAlt}
              width={1087}
              height={1447}
              sizes="(min-width: 768px) 300px, 240px"
              className="h-auto w-[240px] rounded-2xl border border-[var(--color-border)] object-cover md:w-[300px]"
            />
          </Reveal>
        </div>
      </section>

      {/* The story in three short cards: first paragraph of each chapter only. */}
      <section className="relative px-5 py-12 md:px-10 md:py-16">
        <div className="shell">
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-border)] md:grid-cols-3">
            {aboutChapters.map((chapter, index) => (
              <li
                key={chapter.heading[locale]}
                className="bg-[var(--color-bg)] p-6 md:p-8"
              >
                <span className="text-[11px] text-[var(--color-text-muted)]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="mt-4 font-serif text-[clamp(22px,2vw,28px)] leading-[1.15] font-light tracking-[-0.02em]">
                  {chapter.heading[locale]}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.6] text-[var(--color-text-muted)]">
                  {chapter.paragraphs[locale][0]}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="relative px-5 py-12 md:px-10 md:py-16"
        aria-label={dictionary.pages.about.skillsAndTools}
      >
        <div className="shell">
          <div className="grid gap-10 md:grid-cols-2 md:gap-12">
            <div>
              <h2 className="font-serif text-[clamp(22px,2.2vw,30px)] leading-[1.1] font-light tracking-[-0.02em]">
                {dictionary.pages.about.skills}
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-[var(--color-border)] px-4 py-2 text-[13px] text-[var(--color-text-soft)]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-serif text-[clamp(22px,2.2vw,30px)] leading-[1.1] font-light tracking-[-0.02em]">
                {dictionary.pages.about.tools}
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-full border border-[var(--color-border)] px-4 py-2 text-[13px] text-[var(--color-text-soft)]"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
