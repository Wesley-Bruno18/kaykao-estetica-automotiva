import { business, type Hours } from '../data/business'

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const minutes = (time: string) => {
  const [hours, mins] = time.split(':').map(Number)
  return hours * 60 + mins
}

export function getBusinessStatus(
  now = new Date(),
  hours: Hours = business.hours,
  timezone = business.timezone,
) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now)
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? ''
  const day = weekdays.indexOf(part('weekday'))
  const schedule = hours[day]
  const currentMinutes = Number(part('hour')) * 60 + Number(part('minute'))
  const isOpen =
    !!schedule &&
    currentMinutes >= minutes(schedule.open) &&
    currentMinutes < minutes(schedule.close)
  return { day, isOpen, schedule }
}

export function localYear() {
  return new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: business.timezone }).format(
    new Date(),
  )
}
