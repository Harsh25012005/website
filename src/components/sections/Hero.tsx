import { SplitHeading } from '@/components/motion/SplitHeading'
import { Reveal } from '@/components/motion/Reveal'
import { CopyEmailButton } from '@/components/ui/CopyEmailButton'
import { site, projectMailto } from '@/content/site'
import type { Locale } from '@/lib/i18n'
import type { Dictionary } from '@/content/dictionary'

type HeroProps = {
  locale: Locale
  dictionary: Dictionary
}

export function Hero({ dictionary }: HeroProps) {
  return (
    <section className="relative flex min-h-svh flex-col justify-center px-5 pt-44 pb-24 md:px-10 md:pt-52 md:pb-24">
      <div className="shell relative flex flex-col">
        <div>
          {/* This h1 is the LCP element on every viewport, and the reveal is the
            last thing standing between the page loading and it being measured:
            LCP lands when the final line clears its mask. The cascade is kept —
            it is what the heading is for — but the lead-in and the per-line
            offset are trimmed to the smallest values that still read as a
            cascade rather than a block. */}
          <SplitHeading
            as="h1"
            immediate
            delay={0.05}
            stagger={0.06}
            className="max-w-[20ch] font-serif text-[clamp(34px,5.4vw,5rem)] leading-[1.3] font-light tracking-[-0.04em] md:max-w-[64.0625rem]"
          >
            {/* Explicit breaks rather than natural wrapping: the line rhythm is
              a design decision, and SplitText masks whatever the layout
              produces. Split across two dictionary lines so each locale keeps
              the two-line shape. */}
            {dictionary.hero.headingLine1} <br />
            {dictionary.hero.headingLine2}
          </SplitHeading>

          <Reveal delay={0.5} className="mt-8 md:mt-10">
            <p className="max-w-[52ch] text-[1.0625rem] leading-[1.55] text-[var(--color-text-soft)] md:text-[1.1875rem]">
              {dictionary.hero.subheading}
            </p>

            <p className="mt-5 text-[0.9375rem] text-white">
              {dictionary.hero.proof}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-4">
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
              <a
                href="#work"
                className="group relative inline-flex items-center gap-2 pb-1 text-[15px] text-white"
              >
                {dictionary.hero.seeWork}
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                >
                  ↓
                </span>
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-white transition-transform duration-700 ease-out group-hover:scale-x-100"
                />
              </a>
            </div>

            <p className="mt-8 text-[0.9375rem] text-[var(--color-text-muted)]">
              {dictionary.hero.metaLine}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
