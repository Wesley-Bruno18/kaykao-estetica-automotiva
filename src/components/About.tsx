import { Camera } from 'lucide-react'
import { business } from '../data/business'
import { OptionalLink, Photo } from './ui'

export function About() {
  return (
    <section id="sobre" className="section about-section">
      <div className="container about-layout">
        <figure className="about-photo" data-reveal>
          <Photo photo={business.images.about} sizes="(min-width: 1000px) 45vw, 100vw" />
          {business.images.about.illustrative && (
            <figcaption className="image-credit">Imagem ilustrativa</figcaption>
          )}
        </figure>
        <div className="about-copy" data-reveal>
          <p className="eyebrow">SOBRE A KAYKÃO</p>
          <h2>CUIDADO DE VERDADE COM O SEU VEÍCULO.</h2>
          <p>{business.copy.about}</p>
          <OptionalLink
            href={business.instagramUrl}
            pending="O perfil oficial no Instagram ainda será informado"
          >
            <Camera size={18} /> Ver no Instagram
          </OptionalLink>
        </div>
      </div>
    </section>
  )
}
