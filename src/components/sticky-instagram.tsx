import { getHttpUrl } from '@/lib/contact'
import { siteConfig } from '@/src/config/site.config'

export function StickyInstagram() {
  const href = getHttpUrl(siteConfig.social.instagram)

  if (!href) return null

  return (
    <a
      className="sticky-instagram"
      href={href}
      aria-label="Visitá nuestro Instagram"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
        <circle cx="18" cy="6" r="1" fill="currentColor" />
      </svg>
    </a>
  )
}
