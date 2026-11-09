import { notFound } from 'next/navigation'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { Reveal } from '@/components/motion/Reveal'
import { ContactForm } from '@/components/sections/ContactForm'
import { serviceSelectOptions } from '@/content/services'
import { JsonLd } from '@/components/seo/JsonLd'
import { getDictionary } from '@/content/dictionary'
import { CopyEmailButton } from '@/components/ui/CopyEmailButton'
import { site, projectMailto } from '@/content/site'
import { isLocale } from '@/lib/i18n'
import { buildMetadata } from '@/lib/seo'
import { graph, breadcrumbSchema, webPageSchema } from '@/lib/schema'

type PageProps = { params: Promise<{ locale: string }> }

const TITLE = 'Contact: Start a UI/UX Design Project'
const DESCRIPTION =
  'Hire Harsh Vaghela for UI/UX, design system, mobile app or SaaS product design. Send a brief with scope and timeline. Replies within 2 working days.'

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) return {}

  return buildMetadata({
    locale,
    path: '/contact',
    title: TITLE,
    description: DESCRIPTION,
    imageAlt: `Contact ${site.name}, ${site.role[locale]}`,
    keywords: [
      'hire UI/UX designer',
      'freelance product designer contact',
      'design project enquiry',
    ],
  })
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const dictionary = getDictionary(locale)

  return (
    <section className="flex min-h-svh flex-col justify-center px-5 pt-24 pb-10 md:px-10 md:pt-28 md:pb-12 lg:min-h-screen lg:py-0">
      <JsonLd
        data={graph(
          webPageSchema({
            locale,
            path: '/contact',
            title: TITLE,
            description: DESCRIPTION,
            type: 'ContactPage',
          }),
          breadcrumbSchema(locale, [{ name: 'Contact', path: '/contact' }]),
        )}
      />

      <div className="shell">
        <div className="grid gap-x-12 gap-y-16 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <SplitHeading
              as="h1"
              immediate
              delay={0.1}
              className="font-serif text-[clamp(40px,5vw,5rem)] leading-[1.05] font-light tracking-[-0.04em]"
            >
              {dictionary.pages.contact.heading}
            </SplitHeading>

            <Reveal delay={0.32}>
              <p className="mt-8 max-w-[48ch] text-[1.0625rem] leading-[1.55] text-[var(--color-text-soft)] md:text-[1.1875rem]">
                {dictionary.pages.contact.intro}
              </p>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-4">
                <a
                  href={projectMailto}
                  className="inline-flex h-12 items-center rounded-full border border-white bg-white px-8 text-[15px] leading-none text-black transition-colors duration-200 hover:bg-transparent hover:text-white active:scale-[0.97]"
                >
                  {dictionary.cta.label}
                </a>
                <CopyEmailButton
                  email={site.email}
                  label={dictionary.cta.copyEmail}
                  copiedLabel={dictionary.cta.copied}
                  ariaLabel={dictionary.cta.copyEmailAria}
                />
              </div>
              <p className="mt-4 text-[15px] text-[var(--color-text-muted)]">
                {site.email}
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <p className="mb-8 text-[0.9375rem] text-white">
              {dictionary.cta.replyTime}
            </p>
            {/* The select options are built here, on the server, so the whole
                of `content/services.ts` stays out of the client bundle. */}
            <ContactForm
              locale={locale}
              dictionary={dictionary}
              serviceOptions={serviceSelectOptions(locale)}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
