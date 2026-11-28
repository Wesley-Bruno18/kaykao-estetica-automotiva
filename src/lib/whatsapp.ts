import { business } from '../data/business'

export function whatsappUrl(serviceMessage?: string) {
  const message = serviceMessage
    ? `Olá! Gostaria de agendar ${serviceMessage} na ${business.name}. Poderia me passar mais informações?`
    : `Olá! Gostaria de agendar um serviço na ${business.name}. Poderia me passar mais informações?`
  return `https://wa.me/${business.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
}
