import { useEffect } from 'react'

export function useReveal() {
  useEffect(() => {
    if (
      !('IntersectionObserver' in window) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.05, rootMargin: '0px 0px 20px 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((element) => {
      element.classList.add('reveal-ready')
      observer.observe(element)
    })
    return () => {
      observer.disconnect()
      document
        .querySelectorAll('.reveal-ready')
        .forEach((element) => element.classList.remove('reveal-ready'))
    }
  }, [])
}
