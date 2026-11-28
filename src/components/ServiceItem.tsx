import { Armchair, Disc3, Droplets, RefreshCw, ShieldCheck, Sparkles, SprayCan } from 'lucide-react'
import { type Service } from '../data/business'
import { Photo, WhatsAppLink } from './ui'

function HeadlightIcon({ size = 24, strokeWidth = 1.5 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 5v14c6 0 9-3 9-7s-3-7-9-7Z" />
      <path d="m3 7 5 1M2 12h6M3 17l5-1" />
    </svg>
  )
}

const icons = {
  sparkles: Sparkles,
  disc: Disc3,
  headlight: HeadlightIcon,
  shield: ShieldCheck,
  droplets: Droplets,
  spray: SprayCan,
  refresh: RefreshCw,
  seat: Armchair,
}

export function ServiceItem({ service }: { service: Service }) {
  const Icon = icons[service.icon]
  return (
    <li className="service-item">
      {service.image ? (
        <div className="service-thumbnail">
          <Photo photo={service.image} sizes="(min-width: 600px) 140px, 88px" />
        </div>
      ) : (
        <span className="service-icon">
          <Icon size={23} strokeWidth={1.5} />
        </span>
      )}
      <div className="service-copy">
        <h3>{service.name}</h3>
        <p>{service.description}</p>
      </div>
      <WhatsAppLink className="service-book" service={service.message}>
        <span>Agendar</span>
        <span className="sr-only"> {service.name}</span>
      </WhatsAppLink>
    </li>
  )
}
