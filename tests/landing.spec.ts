import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

for (const width of [320, 375, 390, 414, 430, 768, 1024, 1440]) {
  test(`layout legível e sem overflow em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    await expect(page.locator('h1')).toHaveText('SEU CARRO COM CARA DE ZERO.')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    )
    await expect(page.locator('.service-item')).toHaveCount(9)
    for (const id of ['servicos', 'resultados', 'trabalhos', 'sobre', 'avaliacoes', 'contato'])
      await expect(page.locator(`#${id}`)).toBeAttached()
    const tooSmall = await page.locator('a, button, input').evaluateAll((elements) =>
      elements
        .filter((element) => {
          const bounds = element.getBoundingClientRect()
          const style = getComputedStyle(element)
          return (
            bounds.width > 0 &&
            bounds.height > 0 &&
            style.visibility !== 'hidden' &&
            !element.closest('[inert]') &&
            (bounds.width < 43.9 || bounds.height < 43.9)
          )
        })
        .map(
          (element) =>
            `${element.textContent?.trim() || element.getAttribute('aria-label')}: ${element.getBoundingClientRect().width}×${element.getBoundingClientRect().height}`,
        ),
    )
    expect(tooSmall).toEqual([])
    expect(errors).toEqual([])
  })
}

test('menu, âncoras e mensagens de agendamento', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Abrir menu' }).click()
  await expect(page.getByRole('navigation', { name: 'Navegação no celular' })).toBeVisible()
  await page
    .getByRole('navigation', { name: 'Navegação no celular' })
    .getByRole('link', { name: 'Serviços', exact: true })
    .click()
  await expect(page).toHaveURL(/#servicos$/)
  await expect(page.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute(
    'aria-expanded',
    'false',
  )
  for (const row of await page.locator('.service-item').all()) {
    const name = await row.locator('h3').innerText()
    const href = await row.getByRole('link').getAttribute('href')
    const url = new URL(href!)
    expect(url.pathname).toBe('/5521992630330')
    expect(url.searchParams.get('text')?.toLowerCase()).toContain(name.toLowerCase())
  }
  await page.getByRole('button', { name: 'Abrir menu' }).click()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Abrir menu' })).toBeFocused()
})

test('comparador responde ao teclado e ao toque', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const slider = page.getByRole('slider')
  await slider.scrollIntoViewIfNeeded()
  await slider.focus()
  await page.keyboard.press('End')
  await expect(slider).toHaveValue('100')
  await page.keyboard.press('Home')
  await expect(slider).toHaveValue('0')
  const box = (await slider.boundingBox())!
  await page.touchscreen.tap(box.x + box.width * 0.75, box.y + box.height / 2)
  expect(Number(await slider.inputValue())).toBeGreaterThan(60)
  expect(Number(await slider.inputValue())).toBeLessThan(90)
  await expect(page.locator('.comparison-before')).toHaveCSS('clip-path', /inset/)
})

test('galeria amplia, navega e devolve o foco ao fechar', async ({ page }) => {
  await page.goto('/')
  const opener = page.getByRole('button', { name: /Ampliar: Encontro com Ao Raboni/ })
  await opener.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.getByRole('button', { name: 'Próxima fotografia' }).click()
  await expect(page.getByRole('dialog').getByRole('heading')).toHaveText('Fusca azul')
  await expect(page.getByRole('dialog').locator('img')).toHaveJSProperty('complete', true)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).not.toBeVisible()
  await expect(opener).toBeFocused()
})

test('carrossel e mapa sob demanda', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.route('https://maps.google.com/**', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<html lang="pt-BR"><title>Mapa</title><body>Mapa de teste</body></html>',
    }),
  )
  await page.goto('/')
  await expect(page.locator('.review-author').filter({ hasText: 'LSilva' })).toBeVisible()
  await expect(page.getByText('Avaliação no Google', { exact: true })).toHaveCount(3)
  await expect(page.locator('iframe')).toHaveCount(0)
  await page.getByRole('button', { name: 'Próxima avaliação' }).click()
  await expect
    .poll(() => page.locator('.reviews-track').evaluate((track) => track.scrollLeft))
    .toBeGreaterThan(100)
  await page.getByRole('button', { name: /Ver localização no mapa/ }).click()
  await expect(page.getByTitle('Localização da Kaykão no Google Maps')).toBeVisible()
  const maps = new URL(
    (await page.getByRole('link', { name: 'Abrir no Google Maps' }).getAttribute('href'))!,
  )
  expect(maps.searchParams.get('query')).toContain('Tv. Santa Inês, 14')
})

test('acessibilidade automatizada no celular', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze()
  expect(results.violations).toEqual([])
})

test('SEO e recursos locais carregam', async ({ page, request }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/Kaykão Estética Automotiva/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow')
  expect(await page.locator('script[type="application/ld+json"]').textContent()).toContain(
    'AutomotiveBusiness',
  )
  await expect(page.getByRole('link', { name: /Ver no Instagram/ })).toHaveAttribute(
    'href',
    'https://www.instagram.com/kaykaopolimentos/',
  )
  const googleReviews = page.getByRole('link', { name: /Ver avaliações no Google/ })
  await expect(googleReviews).toHaveAttribute('href', /google\.com\/maps\/search/)
  expect(new URL((await googleReviews.getAttribute('href'))!).searchParams.get('query')).toContain(
    'Kaykão Estética Automotiva',
  )
  for (const path of [
    '/robots.txt',
    '/sitemap.xml',
    '/favicon.svg',
    '/images/encontro-rabony.webp',
    '/images/encontro-rabony-400.webp',
    '/images/fusca-azul.webp',
    '/images/moto-honda.webp',
    '/images/motor.webp',
    '/images/profissional-polindo.webp',
    '/images/lavagem-oficina.webp',
    '/images/sedan-cinza.webp',
    '/images/polimento-bmw.webp',
    '/images/farol-antes.webp',
    '/images/farol-depois.webp',
    '/images/og-kaykao.jpg',
  ])
    expect((await request.get(path)).ok()).toBeTruthy()
})
