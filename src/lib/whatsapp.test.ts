import { describe, expect, it } from 'vitest'
import { business } from '../data/business'
import { whatsappUrl } from './whatsapp'

describe('Links de agendamento', () => {
  it('usa o número fornecido e uma mensagem geral legível', () => {
    const url = new URL(whatsappUrl())
    expect(url.origin).toBe('https://wa.me')
    expect(url.pathname).toBe('/5521992630330')
    expect(url.searchParams.get('text')).toBe(
      'Olá! Gostaria de agendar um serviço na Kaykão. Poderia me passar mais informações?',
    )
  })
  it.each(business.services.filter((s) => s.enabled))(
    'identifica $name e preserva os acentos',
    (service) => {
      const link = whatsappUrl(service.message)
      expect(new URL(link).searchParams.get('text')).toContain(service.message)
      expect(link).not.toContain(' ')
      expect(new URL(link).searchParams.get('text')).toContain('informações?')
    },
  )
  it('mantém os dois serviços ainda não confirmados desativados', () => {
    expect(business.services.filter((s) => !s.enabled).map((s) => s.id)).toEqual([
      'higienizacao-interna',
      'vitrificacao-pintura',
    ])
  })
})
