import { business } from '../data/business'
import { ServiceItem } from './ServiceItem'
import { SectionHeading, WhatsAppLink } from './ui'

export function ServiceList() {
  return (
    <section id="servicos" className="section services-section">
      <div className="container services-layout">
        <div className="services-intro" data-reveal>
          <SectionHeading
            eyebrow="DO BÁSICO AO MINUCIOSO"
            title="SERVIÇOS"
            description={business.copy.servicesDescription}
          />
        </div>
        <ul className="service-list" data-reveal>
          {business.services
            .filter((s) => s.enabled)
            .map((service) => (
              <ServiceItem key={service.id} service={service} />
            ))}
        </ul>
        <div className="service-help">
          <p>
            Não sabe qual serviço escolher?{' '}
            <WhatsAppLink className="button-text">Vamos conversar</WhatsAppLink>
          </p>
          {business.services.some((service) => service.enabled && service.image?.illustrative) && (
            <span>Miniaturas ilustrativas dos serviços.</span>
          )}
        </div>
      </div>
    </section>
  )
}
