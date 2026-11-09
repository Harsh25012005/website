'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'

type CopyEmailButtonProps = {
  email: string
  label: string
  copiedLabel: string
  ariaLabel: string
  className?: string
}

/**
 * Small secondary button next to a mailto link, for visitors with no mail app
 * bound to `mailto:` (which silently does nothing). Writes the address to the
 * clipboard and swaps its label to "Copied" for two seconds.
 *
 * A real `<button>`, so Enter and Space work and it takes the global focus
 * ring. The status text sits in a polite live region so a screen reader hears
 * the confirmation as well as sighted users seeing it.
 */
export function CopyEmailButton({
  email,
  label,
  copiedLabel,
  ariaLabel,
  className,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      // Clipboard API unavailable (insecure context, old browser): fall back
      // to a throwaway textarea and the legacy command.
      const textarea = document.createElement('textarea')
      textarea.value = email
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={ariaLabel}
        className={cn(
          'inline-flex h-12 cursor-pointer items-center rounded-full border border-[var(--color-border-interactive)] px-5 text-[14px] leading-none text-[var(--color-text-soft)] transition-colors duration-200 hover:border-white hover:text-white',
          className,
        )}
      >
        {copied ? copiedLabel : label}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? copiedLabel : ''}
      </span>
    </>
  )
}
