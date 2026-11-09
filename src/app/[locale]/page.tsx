import { notFound } from 'next/navigation'
import { Hero } from '@/components/sections/Hero'
import { SelectedWork } from '@/components/sections/SelectedWork'
import { Services } from '@/components/sections/Services'
import { ArticlesTeaser } from '@/components/sections/ArticlesTeaser'
import { JsonLd } from '@/components/seo/JsonLd'
import { getDictionary } from '@/content/dictionary'
import { isLocale } from '@/lib/i18n'
import { buildMetadata } from '@/lib/seo'
import {
  graph,
  personSchema,
  websiteSchema,
  professionalServiceSchema,
  webPageSchema,
} from '@/lib/schema'

type PageProps = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) return {}

  // Title, description and OG alt live in the dictionary so the ES and FR
  // versions say the same thing as the English one.
  const { title, description, ogImageAlt } = getDictionary(locale).home

  return buildMetadata({
    locale,
    path: '/',
    // The name already leads this title; without `titleIsAbsolute` the root
    // layout's `%s - Harsh Vaghela` template appends it a second time and the
    // brand burns two of the ~60 characters a SERP will show.
    titleIsAbsolute: true,
    title,
    description,
    imageAlt: ogImageAlt,
    keywords: [
      'UI/UX designer',
      'product designer',
      'freelance UI UX designer India',
      'design systems designer',
      'SaaS product design',
      'Figma to React',
    ],
  })
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const dictionary = getDictionary(locale)
  const { title, description } = dictionary.home

  return (
    <>
      {/* The site's only full declaration of Person, WebSite and the business.
          Every other page references these three by `@id`. */}
      <JsonLd
        data={graph(
          personSchema(),
          websiteSchema(),
          professionalServiceSchema(),
          webPageSchema({
            locale,
            path: '/',
            title,
            description,
          }),
        )}
      />

      <Hero locale={locale} dictionary={dictionary} />
      <SelectedWork locale={locale} dictionary={dictionary} />
      <Services locale={locale} dictionary={dictionary} />
      <ArticlesTeaser locale={locale} dictionary={dictionary} />
    </>
  )
}
