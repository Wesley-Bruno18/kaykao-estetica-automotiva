import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ServiceList } from './components/ServiceList'
import { BeforeAfter } from './components/BeforeAfter'
import { WorkGallery } from './components/WorkGallery'
import { About } from './components/About'
import { Reviews } from './components/Reviews'
import { BusinessHours } from './components/BusinessHours'
import { Location } from './components/Location'
import { SectionHeading } from './components/ui'
import { ContactCTA } from './components/ContactCTA'
import { Footer } from './components/Footer'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { useReveal } from './hooks/useReveal'

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <ServiceList />
        <BeforeAfter />
        <WorkGallery />
        <About />
        <Reviews />
        <section id="contato" className="section contact-section">
          <div className="container">
            <SectionHeading eyebrow="PERTINHO DE VOCÊ" title="HORÁRIO E ENDEREÇO" />
            <div className="contact-layout">
              <BusinessHours />
              <Location />
            </div>
          </div>
        </section>
        <ContactCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
