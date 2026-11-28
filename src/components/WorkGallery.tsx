import { useEffect, useRef, useState } from 'react'
import {
  Bike,
  CarFront,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ScanLine,
  Sparkles,
  X,
} from 'lucide-react'
import { business, type GalleryItem } from '../data/business'
import { Photo, SectionHeading } from './ui'

const placeholderIcons = [CarFront, Sparkles, Bike, ScanLine]

function GalleryImage({
  item,
  index,
  enlarged = false,
}: {
  item: GalleryItem
  index: number
  enlarged?: boolean
}) {
  const Icon = placeholderIcons[index % placeholderIcons.length]
  if (item.image)
    return <Photo photo={item.image} sizes={enlarged ? '90vw' : '(min-width: 1000px) 25vw, 50vw'} />
  return (
    <div className={`gallery-placeholder placeholder-${index % 4}`}>
      <Icon strokeWidth={0.7} />
      <span>Foto em breve</span>
    </div>
  )
}

export function WorkGallery() {
  const [selected, setSelected] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const item = selected === null ? null : business.gallery[selected]
  const change = (direction: number) =>
    setSelected((current) =>
      current === null
        ? null
        : (current + direction + business.gallery.length) % business.gallery.length,
    )
  const close = () => {
    dialog.current?.close()
    setSelected(null)
  }
  useEffect(() => {
    if (selected === null) return
    if (!dialog.current?.open) dialog.current?.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [selected])
  return (
    <section id="trabalhos" className="section gallery-section">
      <div className="container">
        <div className="section-topline">
          <SectionHeading
            eyebrow="FEITO COM CAPRICHO"
            title="O TRABALHO"
            description="Carros, motos e registros da Kaykão."
          />
          <p className="gallery-note">
            {business.gallery.some((entry) => entry.image)
              ? 'Toque nas fotos para ver de perto.'
              : 'A galeria está esperando os registros reais da Kaykão.'}
          </p>
        </div>
        <div className="gallery-grid">
          {business.gallery.map((entry, index) => (
            <button
              className="gallery-item"
              key={entry.id}
              type="button"
              data-reveal
              onClick={(event) => {
                opener.current = event.currentTarget
                setSelected(index)
              }}
              aria-label={`Ampliar: ${entry.title}${!entry.image ? ' — foto pendente' : ''}`}
            >
              <div className="gallery-photo">
                <GalleryImage item={entry} index={index} />
                <span className="gallery-expand">
                  <Maximize2 size={16} />
                </span>
                {entry.image?.illustrative && <span className="image-credit">Ilustrativa</span>}
              </div>
              <span className="gallery-caption">
                <strong>{entry.title}</strong>
                <span>{entry.category}</span>
              </span>
            </button>
          ))}
        </div>
        <dialog
          ref={dialog}
          className="lightbox"
          aria-label="Galeria de trabalhos ampliada"
          onCancel={(event) => {
            event.preventDefault()
            close()
          }}
          onClose={() => {
            setSelected(null)
            opener.current?.focus()
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) close()
          }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') change(-1)
            if (event.key === 'ArrowRight') change(1)
          }}
        >
          {item && (
            <div className="lightbox-content">
              <button
                autoFocus
                className="icon-button lightbox-close"
                type="button"
                onClick={close}
                aria-label="Fechar fotografia"
              >
                <X />
              </button>
              <div className="lightbox-image">
                <GalleryImage item={item} index={selected!} enlarged />
              </div>
              <div className="lightbox-footer">
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => change(-1)}
                  aria-label="Fotografia anterior"
                >
                  <ChevronLeft />
                </button>
                <div aria-live="polite">
                  <h3>{item.title}</h3>
                  <p>
                    {!item.image
                      ? 'Espaço reservado para fotografia real.'
                      : item.image.illustrative
                        ? 'Imagem ilustrativa. Não representa um trabalho da Kaykão.'
                        : item.category}
                  </p>
                  <span>
                    {selected! + 1} / {business.gallery.length}
                  </span>
                </div>
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => change(1)}
                  aria-label="Próxima fotografia"
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
          )}
        </dialog>
      </div>
    </section>
  )
}
