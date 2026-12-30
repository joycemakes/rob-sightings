'use strict'
const $ = (sel) => document.querySelector(sel)
const icon = (name) => '<svg class="icon" aria-hidden="true"><use href="#' + name + '"/></svg>'
const art = (item) => 'assets/' + item.image + '.webp'
const mapArea = $('#atlas'),
  viewport = $('#viewport'),
  profile = $('.profile')
const reader = $('#reader'),
  guide = $('#guide'),
  gallery = $('#gallery')
const byPlace = (place) => stories.filter((s) => s.place === place)
const places = [...new Set(stories.map((s) => s.place))]
const mobile = matchMedia('(max-width:800px), (max-width:960px) and (orientation:portrait)')
const clamp = (x, min, max) => Math.max(min, Math.min(max, x))
const point = (place, extra = '') =>
  '<div class="place-line">' +
  icon('pin') +
  place +
  (extra ? '<small>' + extra + '</small>' : '') +
  '</div>'
const attr = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
$('#total').textContent = stories.length
$('#total-text').textContent = stories.length + ' sightings'
let current = -1,
  lastRandom = -1,
  filter = 'All',
  collection = stories
let basePage = 'map',
  previewing
const preview = $('#preview')
function peek(place) {
  if (mobile.matches || reader.open || guide.open || mapArea.hidden) return
  const list = byPlace(place),
    s = list[0]
  if (!s) return
  previewing = place
  const excerpt =
    s.text.match(/^.{38,104}?[.!?](?= |$)/)?.[0] || s.text.slice(0, 95).replace(/\s+\S*$/, '') + '…'
  preview.innerHTML =
    '<div class="preview-top"><img class="preview-image" src="' +
    art(s) +
    '" alt=""></div>' +
    '<div class="preview-copy">' +
    point(s.place, list.length > 1 ? list.length + ' sightings' : '') +
    '<h2>' +
    s.title +
    '</h2><p>' +
    excerpt +
    '</p><div class="infoline">Click pin to open ' +
    icon('arrow') +
    '</div></div>'
  preview.hidden = false
}
function unpeek() {
  preview.hidden = true
  previewing = null
}
function hook(el, getPlace) {
  el.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse' && !e.buttons) peek(getPlace())
  })
  el.addEventListener('pointerleave', unpeek)
  el.addEventListener('focus', () => {
    if (el.matches(':focus-visible')) peek(getPlace())
  })
  el.addEventListener('blur', unpeek)
  el.addEventListener('click', () => openStory(byPlace(getPlace())[0]))
}
const pins = [
  ['Leeds', 383, 248],
  ['Derby', 389, 343],
  ['Exeter', 212, 581],
  ['Woking', 468, 517],
  ['London', 505, 497],
  ['Croydon', 507, 511],
].map(([place, x, y]) => {
  const node = document.createElement('div')
  node.className = 'marker'
  const entries = byPlace(place)
  node.innerHTML =
    '<svg class="lead" aria-hidden="true"><line stroke="#38557a" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 5"/><circle r="3.6" stroke="white" stroke-width="1.6" fill="#355479"/></svg>' +
    '<button class="spot" aria-label="' +
    place +
    ', ' +
    entries.length +
    (entries.length === 1 ? ' sighting' : ' sightings') +
    '"><span class="badge" aria-hidden="true"><svg viewBox="0 0 60 71"><path fill="#fa564b" stroke="white" stroke-width="3" d="M30 69Q2 47 2 30a28 28 0 1 1 56 0Q58 47 30 69Z"/><path fill="#d73e40" d="M30 67Q43 56 51 44Q41 54 30 54Q18 54 9 44Z"/></svg><span class="face"></span></span><span class="place-label">' +
    place +
    '</span></button>'
  $('#places').append(node)
  const btn = node.querySelector('button')
  hook(btn, () => place)
  return { place, x, y, node, lead: node.querySelector('.lead'), line: node.querySelector('line') }
})
let country = 'Australia'
function updateInset() {
  $('#abroad img').src = country === 'Australia' ? 'assets/australia.svg' : 'assets/usa.svg'
  $('#abroad span').textContent = country
  $('#swap').title = 'Show ' + (country === 'Australia' ? 'USA' : 'Australia')
  $('#swap').setAttribute('aria-label', $('#swap').title)
}
$('#swap').onclick = () => {
  unpeek()
  country = country === 'Australia' ? 'USA' : 'Australia'
  updateInset()
}
updateInset()
hook($('#abroad'), () => country)
let scale = 1,
  zoom = 1,
  shiftX = 0,
  shiftY = 0,
  centreX,
  centreY,
  size,
  fit
function layout() {
  if (mapArea.hidden) return
  const w = viewport.clientWidth,
    h = viewport.clientHeight,
    compact = mobile.matches
  const vertical = compact && (h > 530 || w < 590)
  let left = compact ? 0 : profile.offsetLeft + profile.offsetWidth + 6
  let right = compact ? 0 : Math.min(94, w * 0.075)
  let top = vertical ? Math.max(12, h * 0.034) : 0
  let bottom = vertical ? h - profile.offsetTop : 0
  mapArea.style.setProperty('--profile-bottom', bottom + 'px')
  centreX = (left + w - right) / 2
  centreY = (top + h - bottom) / 2
  if (vertical && w < 580) {
    centreX -= 2
    centreY -= 25
  }
  const region = h - bottom - top
  fit = Math.min((w - left - right) / (vertical ? 685 : 690), region / (vertical ? 699 : 723))
  size = clamp(fit * 51, compact ? 33 : 40, compact ? 48 : 68)
  if (vertical && w < 580) {
    size = clamp(w * 0.095, 31, 42)
    fit = Math.min((w - 14) / 646, (region - 55) / 680)
  }
  if (vertical) {
    const delta = centreY + 174 * fit + 0.65 * size + 30 - $('#inset').offsetTop + 10
    if (delta > 0 && w < 720) centreY -= Math.min(delta, w < 580 ? 64 : 47)
  }
  if (!compact) {
    centreY -= 10
    centreX -= Math.max(0, (w - 1150) * 0.078)
    centreX = Math.min(
      centreX,
      w -
        $('#inset').offsetWidth -
        parseFloat(getComputedStyle($('#inset')).right) -
        size * 2.72 -
        153 * fit -
        14,
    )
  }
  renderMap()
}
function renderMap() {
  scale = fit * zoom
  shiftX = clamp(shiftX, -scale * 467, scale * 467)
  shiftY = clamp(shiftY, -scale * 404, scale * 404)
  let x = centreX - 354 * scale + shiftX,
    y = centreY - 337 * scale + shiftY
  $('#geography').style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')'
  $('#places').style.setProperty('--size', size + 'px')
  const narrow = viewport.clientWidth < 580
  const step = Math.max(size * 1.48, 61)
  for (const p of pins) {
    // The tips are offset at small scales so the three nearby labels stay distinct.
    let dx = 0,
      dy = 0
    const gap = Math.max(0, step - 20 * scale)
    if (p.place === 'Leeds') dy = -Math.max(0, 2.02 * size - 95 * scale + 6)
    if (p.place === 'London') {
      dy = -Math.max(0, 1.15 * size - 6 * scale) - (narrow ? 3 : 0)
      dx = narrow ? 7 : 6
    }
    if (p.place === 'Woking') {
      dx = -Math.max(0, step - 32 * scale)
      dy = 0.47 * size
    }
    if (p.place === 'Croydon') {
      dx = gap + (narrow ? -5 : 4)
      dy = 0.65 * size + (narrow ? 1 : 0)
    }
    const px = x + p.x * scale + dx,
      py = y + p.y * scale + dy
    p.node.style.left = px + 'px'
    p.node.style.top = py + 'px'
    p.lead.style.display = Math.abs(dx) + Math.abs(dy) > 11 ? 'block' : 'none'
    p.line.setAttribute('x2', -dx)
    p.line.setAttribute('y2', -dy)
    p.lead.lastChild.setAttribute('cx', -dx)
    p.lead.lastChild.setAttribute('cy', -dy)
  }
  $('#zoom-in').disabled = zoom >= 3.5
  $('#zoom-out').disabled = zoom <= 0.8
}
function zoomTo(value, x = centreX, y = centreY) {
  const old = zoom
  zoom = clamp(value, 0.8, 3.5)
  shiftX = ((shiftX + centreX - x) * zoom) / old + x - centreX
  shiftY = ((shiftY + centreY - y) * zoom) / old + y - centreY
  unpeek()
  renderMap()
}
function resetMap() {
  zoom = 1
  shiftX = shiftY = 0
  unpeek()
  layout()
}
$('#reset').onclick = resetMap
$('#zoom-in').onclick = () => zoomTo(zoom * 1.28)
$('#zoom-out').onclick = () => zoomTo(zoom / 1.28)
viewport.onwheel = (e) => {
  e.preventDefault()
  const rect = viewport.getBoundingClientRect()
  zoomTo(
    zoom * Math.exp(-clamp(e.deltaY, -120, 120) * 0.002),
    e.clientX - rect.left,
    e.clientY - rect.top,
  )
}
const pointers = new Map()
let lastDrag = null
function dragPoint() {
  const [a, b] = pointers.values()
  if (!a) return null
  const rect = viewport.getBoundingClientRect()
  return b
    ? {
        x: (a.x + b.x) / 2 - rect.left,
        y: (a.y + b.y) / 2 - rect.top,
        d: Math.hypot(a.x - b.x, a.y - b.y),
      }
    : { x: a.x - rect.left, y: a.y - rect.top, d: 0 }
}
viewport.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || e.target.closest('button')) return
  viewport.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
  lastDrag = dragPoint()
  viewport.classList.add('drag')
  unpeek()
})
viewport.addEventListener('pointermove', (e) => {
  if (!pointers.has(e.pointerId) || !lastDrag) return
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
  const p = dragPoint()
  if (p.d && lastDrag.d) zoomTo((zoom * p.d) / lastDrag.d, lastDrag.x, lastDrag.y)
  shiftX += p.x - lastDrag.x
  shiftY += p.y - lastDrag.y
  lastDrag = p
  renderMap()
})
function release(e) {
  pointers.delete(e.pointerId)
  lastDrag = dragPoint()
  if (!pointers.size) viewport.classList.remove('drag')
}
for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture'])
  viewport.addEventListener(ev, release)
viewport.addEventListener('keydown', (e) => {
  const commands = {
    '+': () => zoomTo(zoom * 1.28),
    '=': () => zoomTo(zoom * 1.28),
    '-': () => zoomTo(zoom / 1.28),
    Home: resetMap,
    ArrowRight: () => (shiftX -= 50),
    ArrowLeft: () => (shiftX += 50),
    ArrowUp: () => (shiftY += 50),
    ArrowDown: () => (shiftY -= 50),
  }
  if (Object.hasOwn(commands, e.key)) {
    e.preventDefault()
    commands[e.key]()
    renderMap()
  }
})
function drawGallery() {
  collection = filter === 'All' ? stories : byPlace(filter)
  $('#filters').replaceChildren()
  for (const label of ['All', ...places]) {
    const btn = document.createElement('button')
    btn.textContent = label
    btn.setAttribute('aria-pressed', String(filter === label))
    btn.onclick = () => {
      filter = label
      drawGallery()
      $('#filters [aria-pressed=true]').focus({ preventScroll: true })
    }
    $('#filters').append(btn)
  }
  $('#stories').innerHTML = collection
    .map(
      (s) =>
        '<a class="tile" href="#sighting/' +
        s.id +
        '"><img src="' +
        art(s) +
        '" loading="lazy" alt="' +
        attr(s.alt) +
        '">' +
        point(s.place) +
        '<h3>' +
        s.title +
        '</h3></a>',
    )
    .join('')
}
function openStory(s) {
  if (!s) return
  unpeek()
  history.pushState({ from: basePage, internal: true }, '', '#sighting/' + s.id)
  router()
}
$('#stories').onclick = (e) => {
  const a = e.target.closest('a')
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return
  e.preventDefault()
  openStory(stories.find((s) => s.id === a.hash.split('/')[1]))
}
function getList() {
  return basePage === 'all' &&
    collection.length > 1 &&
    collection.some((s) => s.id === stories[current]?.id)
    ? collection
    : stories
}
function showStory(s) {
  current = stories.indexOf(s)
  const list = getList()
  document.title = s.title + ' | Rob Sightings'
  $('#page').innerHTML =
    '<img alt="' +
    attr(s.alt) +
    '" src="' +
    art(s) +
    '"><div class="story-copy">' +
    point(s.place, context[s.place]) +
    '<h2 id="story-title">' +
    s.title +
    '</h2><p>' +
    s.text +
    '</p></div>'
  $('#counter').textContent =
    (list.length === stories.length ? 'Sighting ' : filter + ' · ') +
    (list.indexOf(s) + 1) +
    ' of ' +
    list.length
  if (!reader.open) reader.showModal()
  reader.scrollTop = 0
}
function step(delta) {
  const list = getList(),
    index = list.indexOf(stories[current])
  const s = list[(index + delta + list.length) % list.length]
  history.replaceState(history.state, '', '#sighting/' + s.id)
  showStory(s)
}
function closeStory() {
  if (history.state?.internal) {
    history.back()
  } else {
    history.replaceState(null, '', '#' + basePage)
    router()
  }
}
function router() {
  unpeek()
  const hash = location.hash.substring(1)
  const s = stories.find((story) => 'sighting/' + story.id === hash)
  basePage = (s ? history.state?.from : hash) === 'all' ? 'all' : 'map'
  const all = basePage === 'all'
  if (all !== mapArea.hidden) {
    mapArea.hidden = all
    gallery.hidden = !all
    if (all) drawGallery()
    else {
      window.scrollTo(0, 0)
      layout()
    }
  }
  $('#all-tab').removeAttribute('aria-current')
  $('#map-tab').removeAttribute('aria-current')
  $('#' + basePage + '-tab').setAttribute('aria-current', 'page')
  if (s) showStory(s)
  else {
    current = -1
    if (reader.open) reader.close()
    document.title = all ? 'All sightings | Rob Sightings' : 'Rob Sightings'
  }
}
$('#prev').onclick = () => step(-1)
$('#next').onclick = () => step(1)
reader.onkeydown = (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault()
    step(e.key === 'ArrowLeft' ? -1 : 1)
  }
}
reader.oncancel = (e) => {
  e.preventDefault()
  closeStory()
}
$('#reader .exit').onclick = closeStory
$('#guide .exit').onclick = () => guide.close()
$('#about').onclick = () => {
  unpeek()
  guide.showModal()
}
for (const d of [reader, guide])
  d.addEventListener('click', (e) => {
    const r = d.getBoundingClientRect()
    if (
      e.target === d &&
      (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    ) {
      if (d === reader) closeStory()
      else guide.close()
    }
  })
document.querySelectorAll('.random').forEach(
  (button) =>
    (button.onclick = () => {
      const pool = stories.filter((s, i) => i !== lastRandom)
      const s = pool[Math.floor(Math.random() * pool.length)]
      lastRandom = stories.indexOf(s)
      openStory(s)
    }),
)
window.addEventListener('hashchange', router)
window.addEventListener('resize', layout)
new ResizeObserver(layout).observe(profile)
document.fonts.ready.then(layout)
layout()
router()
