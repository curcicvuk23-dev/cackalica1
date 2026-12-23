
const termini = buduci(podaci.termini, new Date().toLocaleDateString('sv'))
if (termini.length) {
  const dan = new Intl.DateTimeFormat('sr-Latn-RS', { weekday: 'long' })
  const dm = new Intl.DateTimeFormat('sr-Latn-RS', { day: 'numeric', month: 'long' })
  $('#termini').replaceChildren(...termini.map(t => {
    const d = new Date(t.datum + 'T12:00')
    const kada = el('time', '', el('strong', '', dm.format(d)), `${dan.format(d)} u ${t.vreme}`)
    kada.dateTime = `${t.datum}T${t.vreme}`
    return el('li', t.popunjeno ? 'puno' : '',
      kada,
      el('div', '', el('h3', '', t.naziv), t.opis && el('p', '', t.opis), t.nagrade && el('p', '', 'Nagrade: ' + t.nagrade)),
      el('div', 'gde', el('strong', '', t.lokal), t.adresa, el('span', '', t.popunjeno ? 'Popunjeno' : t.cena || podaci.cena)))
  }))
}

const info = [['Cena', podaci.cena], ['Nagrade', podaci.nagrade], ['Veličina ekipe', podaci.velicinaEkipe], ['Uzrast', podaci.uzrast], ['Rezervacije', podaci.rezervacije]]
for (const [naziv, tekst] of info) {
  if (!tekst) continue
  const dt = [...document.querySelectorAll('#info dt')].find(e => e.textContent === naziv)
  if (dt) dt.nextElementSibling.textContent = tekst
  else $('#info').append(el('div', '', el('dt', '', naziv), el('dd', '', tekst)))
}


if (podaci.slike.length || podaci.utisci.length) {
  $('#utisci').hidden = false
  $('#galerija').append(...podaci.slike.map(s => Object.assign(new Image(), { src: s.fajl, alt: s.opis, loading: 'lazy' })))
  $('#citati').append(...podaci.utisci.map(u => el('blockquote', '', el('p', '', u.tekst), el('footer', '', u.ko))))
}

$('#kopiraj').addEventListener('click', async e => {
  const dugme = e.currentTarget
  try {
    await navigator.clipboard.writeText($('#poruka').innerText)
    dugme.textContent = 'Poruka je kopirana'
  } catch {
    getSelection().selectAllChildren($('#poruka'))
    dugme.textContent = 'Označeno, sad kopiraj'
  }
  setTimeout(() => { dugme.textContent = 'Kopiraj poruku' }, 2500)
})

$('#nav').addEventListener('click', () => {
  if ($('#nav').matches(':popover-open')) $('#nav').hidePopover()
})
