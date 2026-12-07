import { siteUrl } from '@/lib/seo'
import { site } from '@/content/site'
import { projects } from '@/content/projects'
import { services } from '@/content/services'
import { articles } from '@/content/articles'

export const dynamic = 'force-static'

/** Plain-text site summary for AI assistants, built from the content files. */
export function GET() {
  const link = (title: string, path: string, note: string) =>
    `- [${title}](${siteUrl}${path}): ${note}`

  const body = [
    `# ${site.name}`,
    '',
    `> ${site.jobTitle} based in ${site.city.en}, ${site.country}.`,
    '',
    '## About',
    link('About', '/about', `Background of ${site.name}.`),
    link(
      'UI/UX designer in Ahmedabad',
      '/ui-ux-designer-in-ahmedabad',
      'Local design services in Ahmedabad, Gujarat.',
    ),
    '',
    '## Case studies',
    ...projects
      .filter((project) => !project.upcoming)
      .map((project) =>
        link(
          `${project.title.en}: ${project.discipline.en}`,
          `/work/${project.slug}`,
          project.summary.en,
        ),
      ),
    '',
    '## Services',
    ...services.map((service) =>
      link(
        service.title.en,
        `/services/${service.slug}`,
        service.metaDescription,
      ),
    ),
    '',
    '## Articles',
    ...articles.map((article) =>
      link(article.title.en, `/articles/${article.slug}`, article.excerpt.en),
    ),
    '',
    '## Contact',
    link('Contact', '/contact', 'Project enquiries.'),
    '',
  ].join('\n')

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
