import { MapPin } from 'lucide-react'
import { business } from '../data/business'
import { localYear } from '../lib/hours'
import { whatsappUrl } from '../lib/whatsapp'
import { Brand, OptionalLink } from './ui'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <Brand />
          <p>
            <MapPin size={15} /> Santa Cruz — RJ
          </p>
          <div className="footer-links">
            <OptionalLink
              href={business.instagramUrl}
              className="footer-social"
              pending="Perfil oficial do Instagram a confirmar"
            >
              Instagram
            </OptionalLink>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {localYear()} {business.fullName}.
          </p>
          <p>Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
