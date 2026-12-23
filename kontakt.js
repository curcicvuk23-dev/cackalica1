const $ = s => document.querySelector(s)
const el = (tag, cls, ...kids) => {
  const e = document.createElement(tag)
  if (cls) e.className = cls
  e.append(...kids.filter(Boolean))
  return e
}
const red = (naziv, tekst, href) => {
  if (!tekst) return
  const dd = el('dd', '', href ? Object.assign(el('a', '', tekst), { href }) : tekst)
  $('#kontakti').append(el('div', '', el('dt', '', naziv), dd))
}

document.querySelectorAll('[data-ig]').forEach(a => { a.href = `https://www.instagram.com/${podaci.instagram}/` })
$('#ig').textContent = '@' + podaci.instagram
for (const t of podaci.telefoni) red('Telefon', t, 'tel:' + t.replace(/[^+\d]/g, ''))
red('Imejl', podaci.email, 'mailto:' + podaci.email)
red('Organizator', podaci.organizator.naziv)
red('Sedište', podaci.organizator.sediste)
red('Matični broj', podaci.organizator.maticniBroj)
red('PIB', podaci.organizator.pib)

const bar = $('.bar')
let prosli = scrollY
addEventListener('scroll', () => {
  const y = Math.max(0, scrollY)
  bar.classList.toggle('puna', y > 40 || !$('.hero'))
  if (y <= 40) bar.classList.remove('skrivena')
  else if (Math.abs(y - prosli) < 6) return
  else bar.classList.toggle('skrivena', y > prosli && !$('nav:popover-open'))
  prosli = y
}, { passive: true })
