import { business } from '../data/business'
import { Photo, WhatsAppLink } from './ui'

export function ContactCTA() {
  return (
    <section className="contact-cta" aria-labelledby="cta-title">
      <div className="cta-photo">
        <Photo photo={business.images.contact} />
      </div>
      <div className="container cta-inner" data-reveal>
        <h2 id="cta-title">BORA DEIXAR SEU CARRO BRILHANDO?</h2>
        <WhatsAppLink />
      </div>
      {business.images.contact.illustrative && (
        <span className="image-credit">Imagem ilustrativa</span>
      )}
    </section>
  )
}
