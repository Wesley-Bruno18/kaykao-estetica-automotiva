import { CalendarDays, CarFront, Star } from 'lucide-react'
import { business } from '../data/business'
import { isPreview } from '../lib/environment'
import { Photo, WhatsAppLink } from './ui'

export function Hero() {
  const showRating = business.google.confirmed || isPreview
  const titleParts = business.copy.heroTitle.split(' ')
  const ending = titleParts.splice(-2)
  return (
    <>
      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="container hero-layout">
          <figure className="hero-image">
            <Photo
              photo={business.images.hero}
              priority
              sizes="(min-width: 1000px) 540px, (min-width: 600px) 470px, 100vw"
            />
          </figure>
          <div className="hero-inner">
            <p className="eyebrow">
              <span className="accent-line" /> ESTÉTICA AUTOMOTIVA EM SANTA CRUZ, RJ
            </p>
            <h1 id="hero-title">
              {titleParts.join(' ')}{' '}
              <span className="hero-ending">
                {ending[0]}{' '}
                <em>
                  {ending[1]?.replace(/\.$/, '')}
                  <span>.</span>
                </em>
              </span>
            </h1>
            <p className="hero-description">{business.copy.heroDescription}</p>
            <div className="hero-buttons">
              <WhatsAppLink />
              <a href="#servicos" className="button button-outline">
                <CalendarDays size={18} /> Ver serviços
              </a>
            </div>
          </div>
        </div>
        {business.images.hero.illustrative && (
          <span className="image-credit">Imagem ilustrativa</span>
        )}
      </section>
      <div className="trust-bar">
        <div className="container trust-inner">
          {showRating && (
            <div className="trust-rating">
              <Star className="trust-star" fill="currentColor" aria-hidden="true" />
              <div>
                <strong>{business.google.rating.toFixed(1).replace('.', ',')} no Google</strong>
                <span>
                  {business.google.count} avaliações{!business.google.confirmed && ' · a confirmar'}
                </span>
              </div>
            </div>
          )}
          <div className="trust-item">
            <CarFront />
            <div>
              <strong>Carros e motos</strong>
              <span>Atendimento especializado</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
