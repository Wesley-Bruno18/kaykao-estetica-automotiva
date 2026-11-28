import { useEffect, useState } from 'react'
import { Clock3 } from 'lucide-react'
import { business } from '../data/business'
import { getBusinessStatus } from '../lib/hours'

const days = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']

export function BusinessHours() {
  const [status, setStatus] = useState(() => getBusinessStatus())
  useEffect(() => {
    const timer = setInterval(() => setStatus(getBusinessStatus()), 30_000)
    return () => clearInterval(timer)
  }, [])
  // Grupos são derivados dos dados, para não divergir do indicador de funcionamento.
  const rows: { days: number[]; text: string }[] = []
  for (const day of [1, 2, 3, 4, 5, 6, 0]) {
    const schedule = business.hours[day]
    const text = schedule ? `${schedule.open} às ${schedule.close}` : 'Fechado'
    const last = rows[rows.length - 1]
    if (last?.text === text) last.days.push(day)
    else rows.push({ days: [day], text })
  }
  return (
    <div className="contact-card hours-card" data-reveal>
      <div className="contact-card-heading">
        <Clock3 size={23} />
        <h3>Horário de funcionamento</h3>
      </div>
      <div className={`business-status ${status.isOpen ? 'is-open' : ''}`} role="status">
        <span />
        {status.isOpen ? 'Aberto agora' : 'Fechado agora'}
      </div>
      <dl className="hours-list">
        {rows.map((row) => (
          <div key={row.days[0]} className={row.days.includes(status.day) ? 'is-today' : ''}>
            <dt>
              {row.days.length === 1
                ? days[row.days[0]]
                : `${days[row.days[0]]} a ${days[row.days[row.days.length - 1]].toLowerCase()}`}
              {row.days.includes(status.day) && <span className="sr-only"> (hoje)</span>}
            </dt>
            <dd>{row.text}</dd>
          </div>
        ))}
      </dl>
      <p className="hours-note">
        Horário de Brasília. Indicador conforme o funcionamento regular. Para feriados, consulte
        pelo WhatsApp.
      </p>
    </div>
  )
}
