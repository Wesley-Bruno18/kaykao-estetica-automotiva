import { type ReactNode } from 'react'
import { business, type BusinessImage } from '../data/business'
import { whatsappUrl } from '../lib/whatsapp'

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.8A8.5 8.5 0 1 1 20.5 11.7Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="m8.6 7.5 1.2 2.4-.9 1.1c.8 1.7 1.9 2.8 3.6 3.5l1.1-.9 2.4 1.2c.1 1.1-.6 2-1.8 2-3.6-.2-7-3.6-7.2-7.2 0-1.2.7-2 1.6-2.1Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label={`${business.fullName} — início`}>
      <span className="brand-name">{business.name.toUpperCase()}</span>
      <span className="brand-tagline">{business.tagline.toUpperCase()}</span>
    </a>
  )
}

export function WhatsAppLink({
  children = 'Agendar no WhatsApp',
  service,
  className = '',
  iconOnly = false,
}: {
  children?: ReactNode
  service?: string
  className?: string
  iconOnly?: boolean
}) {
  return (
    <a
      className={`button button-primary ${className}`}
      href={whatsappUrl(service)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={iconOnly ? 'Conversar com a Kaykão no WhatsApp (abre em nova aba)' : undefined}
    >
      <WhatsAppIcon />
      <span className={iconOnly ? 'sr-only' : undefined}>{children}</span>
    </a>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: string
  description?: string
}) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

export function Photo({
  photo,
  className = '',
  priority = false,
  sizes = '100vw',
}: {
  photo: BusinessImage
  className?: string
  priority?: boolean
  sizes?: string
}) {
  return (
    <img
      className={className}
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={photo.srcSet ? sizes : undefined}
      alt={photo.alt}
      width={photo.width ?? 1600}
      height={photo.height ?? 1067}
      style={{ objectPosition: photo.position }}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
    />
  )
}

export function Stars({ rating = 5 }: { rating?: number }) {
  return (
    <span className="stars" role="img" aria-label={`${rating} de 5 estrelas`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} aria-hidden="true" className={i < Math.round(rating) ? '' : 'star-empty'}>
          ★
        </span>
      ))}
    </span>
  )
}

export function OptionalLink({
  href,
  children,
  className = 'button button-outline',
  pending,
}: {
  href: string
  children: ReactNode
  className?: string
  pending: string
}) {
  if (!href)
    return (
      <span
        className={`${className} link-pending`}
        role="link"
        aria-disabled="true"
        aria-label={pending}
        title={pending}
      >
        {children}
        <span className="pending-note">Em breve</span>
      </span>
    )
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}
