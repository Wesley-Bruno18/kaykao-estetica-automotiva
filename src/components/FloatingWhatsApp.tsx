import { useEffect, useRef, useState } from 'react'
import { WhatsAppLink } from './ui'

export function FloatingWhatsApp() {
  const wrapper = useRef<HTMLDivElement>(null)
  const [obscured, setObscured] = useState(false)
  useEffect(() => {
    let frame = 0
    // Na tela pequena o atalho cede espaço ao conteúdo; o WhatsApp do cabeçalho
    // continua sempre acessível. Evita cobrir texto, sliders ou outro botão.
    const check = () => {
      frame = 0
      const box = wrapper.current?.getBoundingClientRect()
      if (!box) return
      const candidates = document.querySelectorAll(
        'main a, main button, main input, main h1, main h2, main h3, main p, main figcaption, footer a',
      )
      const collision = [...candidates].some((element) => {
        const rect = element.getBoundingClientRect()
        return (
          rect.width > 0 &&
          rect.height > 0 &&
          rect.left < box.right &&
          rect.right > box.left &&
          rect.top < box.bottom &&
          rect.bottom > box.top
        )
      })
      setObscured(collision || !!document.querySelector('dialog[open]'))
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    const observer = new MutationObserver(queue)
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] })
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    check()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])
  return (
    <div
      ref={wrapper}
      className={`floating-whatsapp ${obscured ? 'is-obscured' : ''}`}
      inert={obscured}
    >
      <WhatsAppLink iconOnly className="floating-button" />
    </div>
  )
}
