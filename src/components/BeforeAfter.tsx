import { useId, useState, type CSSProperties } from 'react'
import { ChevronsLeftRight, ImageIcon } from 'lucide-react'
import { business, type Comparison } from '../data/business'
import { Photo, SectionHeading } from './ui'

function ComparisonPlaceholder({ side }: { side: 'before' | 'after' }) {
  return (
    <div className={`comparison-placeholder ${side}`}>
      <svg viewBox="0 0 640 400" aria-hidden="true">
        <path
          d="M-50 330 80 170Q120 130 230 135L610 165 680 330"
          fill="currentColor"
          fillOpacity=".09"
          stroke="currentColor"
          strokeOpacity=".2"
          strokeWidth="2"
        />
        <path
          d="m95 205 320 17 65 100-330-35Z"
          fill="currentColor"
          fillOpacity=".1"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="m125 225 270 14 37 57-270-24Z"
          fill="none"
          stroke="currentColor"
          strokeOpacity=".4"
          strokeWidth="2"
        />
        <circle cx="220" cy="253" r="24" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="305" cy="261" r="24" fill="none" stroke="currentColor" strokeWidth="3" />
        <path
          d="m470 225 175 12M490 250l160 12M510 275l140 12"
          stroke="currentColor"
          strokeOpacity=".3"
          strokeWidth="3"
        />
      </svg>
    </div>
  )
}

function ComparisonSlider({ comparison }: { comparison: Comparison }) {
  const [position, setPosition] = useState(50)
  const id = useId()
  const hasPhotos = !!comparison.before && !!comparison.after
  return (
    <figure className={`comparison-card${hasPhotos ? ' comparison-card--photos' : ''}`} data-reveal>
      <div className="comparison-stage" style={{ '--position': `${position}%` } as CSSProperties}>
        <div className="comparison-layer">
          {hasPhotos ? <Photo photo={comparison.after!} /> : <ComparisonPlaceholder side="after" />}
        </div>
        <div className="comparison-layer comparison-before">
          {hasPhotos ? (
            <Photo photo={comparison.before!} />
          ) : (
            <ComparisonPlaceholder side="before" />
          )}
        </div>
        <span className="comparison-tag tag-before">ANTES</span>
        <span className="comparison-tag tag-after">DEPOIS</span>
        {!hasPhotos && (
          <span className="comparison-demo">
            <ImageIcon size={15} /> Demonstração · fotos reais em breve
          </span>
        )}
        <span className="comparison-divider" aria-hidden="true">
          <span>
            <ChevronsLeftRight size={23} />
          </span>
        </span>
        <label htmlFor={id} className="sr-only">
          Comparar antes e depois: {comparison.service}
        </label>
        <input
          id={id}
          className="comparison-input"
          type="range"
          min="0"
          max="100"
          value={position}
          aria-valuetext={`${position}% da imagem antes visível`}
          onChange={(event) => setPosition(Number(event.target.value))}
        />
      </div>
      <figcaption>
        <div>
          <h3>{comparison.service}</h3>
          <p>Arraste para comparar</p>
        </div>
        <ChevronsLeftRight size={22} aria-hidden="true" />
      </figcaption>
    </figure>
  )
}

export function BeforeAfter() {
  return (
    <section id="resultados" className="section results-section">
      <div className="container">
        <div className="section-topline">
          <SectionHeading
            eyebrow="O DETALHE FAZ A DIFERENÇA"
            title="ANTES E DEPOIS"
            description="Resultados que mostram a diferença de um cuidado profissional."
          />
          <span className="section-note">
            Mais brilho.
            <br />
            Um novo olhar.
          </span>
        </div>
        <div className="comparisons">
          {business.comparisons.map((comparison) => (
            <ComparisonSlider key={comparison.id} comparison={comparison} />
          ))}
        </div>
      </div>
    </section>
  )
}
