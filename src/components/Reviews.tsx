import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { business } from '../data/business'
import { isPreview } from '../lib/environment'
import { OptionalLink, SectionHeading, Stars } from './ui'

export function Reviews() {
  const carousel = useRef<HTMLDivElement>(null)
  const [navigation, setNavigation] = useState({ previous: false, next: false })
  const reviews = business.reviews.filter((review) => review.verified)
  const showDemo = isPreview && !reviews.length
  const total = reviews.length || (showDemo ? 3 : 0)
  const updateNavigation = () => {
    const track = carousel.current
    if (track)
      setNavigation({
        previous: track.scrollLeft > 1,
        next: track.scrollLeft + track.clientWidth < track.scrollWidth - 1,
      })
  }
  useEffect(() => {
    const track = carousel.current
    if (!track) return
    const observer = new ResizeObserver(updateNavigation)
    observer.observe(track)
    updateNavigation()
    return () => observer.disconnect()
  }, [total])
  const move = (direction: number) => {
    const track = carousel.current
    const card = track?.children[0] as HTMLElement | undefined
    if (track && card)
      track.scrollBy({
        left: direction * (card.getBoundingClientRect().width + 16),
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      })
  }
  return (
    <section id="avaliacoes" className="section reviews-section">
      <div className="container">
        <div className="section-topline">
          <SectionHeading eyebrow="QUEM CUIDA, RECOMENDA" title="AVALIAÇÕES" />
          <div className="reviews-controls">
            <button
              className="icon-button"
              type="button"
              aria-label="Avaliação anterior"
              disabled={!navigation.previous}
              onClick={() => move(-1)}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              className="icon-button"
              type="button"
              aria-label="Próxima avaliação"
              disabled={!navigation.next}
              onClick={() => move(1)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
        <div className="reviews-layout">
          <div className="review-summary" data-reveal>
            {business.google.confirmed || isPreview ? (
              <>
                <div className="rating-number">
                  {business.google.rating.toFixed(1).replace('.', ',')} no Google
                </div>
                <Stars />
                <p>
                  <strong>{business.google.count} avaliações</strong>
                </p>
                {!business.google.confirmed && (
                  <p className="confirmation-note">Dados da referência · aguardando confirmação</p>
                )}
              </>
            ) : (
              <>
                <span className="google-letter">G</span>
                <p>A experiência de quem confia seu veículo à Kaykão.</p>
              </>
            )}
          </div>
          {total > 0 ? (
            <div
              className="reviews-track"
              ref={carousel}
              tabIndex={0}
              role="region"
              aria-label="Carrossel de avaliações"
              onScroll={updateNavigation}
            >
              {showDemo
                ? Array.from({ length: 3 }, (_, i) => (
                    <article className="review-card demo-review" key={i}>
                      <div className="review-card-top">
                        <Quote size={24} />
                        <span className="demo-label">DEMONSTRAÇÃO</span>
                      </div>
                      <h3>Espaço para uma avaliação real</h3>
                      <p>
                        O nome, as estrelas e o comentário do cliente serão exibidos aqui após a
                        confirmação da avaliação.
                      </p>
                      <div className="review-author">
                        <span className="review-avatar">K</span>
                        <span>
                          Depoimento a adicionar<small>Prévia de apresentação</small>
                        </span>
                        <span className="google-letter" role="img" aria-label="Google">
                          G
                        </span>
                      </div>
                    </article>
                  ))
                : reviews.map((review) => (
                    <article className="review-card" key={review.id}>
                      <div className="review-card-top">
                        <Stars rating={review.rating} />
                        <span className="google-letter" role="img" aria-label="Google">
                          G
                        </span>
                      </div>
                      <p className="review-text">“{review.text}”</p>
                      <div className="review-author">
                        <span className="review-avatar">{review.name.charAt(0)}</span>
                        <span>
                          {review.name}
                          <small>Avaliação no Google</small>
                        </span>
                      </div>
                    </article>
                  ))}
            </div>
          ) : (
            <div className="reviews-empty">
              <Quote size={32} />
              <p>Em breve, você poderá conferir aqui os relatos dos nossos clientes.</p>
            </div>
          )}
        </div>
        <div className="reviews-link-row">
          <OptionalLink
            className="button button-outline google-reviews-link"
            href={business.googleReviewsUrl}
            pending="A busca das avaliações no Google ainda não está disponível"
          >
            Ver avaliações no Google
          </OptionalLink>
        </div>
      </div>
    </section>
  )
}
