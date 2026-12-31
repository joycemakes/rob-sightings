'use strict'
const $ = (sel) => document.querySelector(sel)
const icon = (name) => '<svg class="icon" aria-hidden="true"><use href="#' + name + '"/></svg>'
const art = (item) => 'assets/' + item.image + '.webp' + (item.image === 'call' ? '?v=6' : '')
const clayArt = (s) => (animations[s.id] ? sceneAsset(s.id, 'webp') : 'assets/clay/' + s.id + '.webp')
const mapArea = $('#atlas'),
  viewport = $('#viewport'),
  profile = $('.profile')
const reader = $('#reader'),
  guide = $('#guide'),
  gallery = $('#gallery')
const byPlace = (place) => stories.filter((s) => s.place === place)
const places = [...new Set(stories.map((s) => s.place))]
const mobile = matchMedia('(max-width:800px), (max-width:960px) and (orientation:portrait)')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const clamp = (x, min, max) => Math.max(min, Math.min(max, x))
const point = (place, extra = '') =>
  '<div class="place-line">' + icon('pin') + place + (extra ? '<small>' + extra + '</small>' : '') + '</div>'
const attr = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
$('#total').textContent = stories.length
$('#total-text').textContent = stories.length + ' sightings'
const replay = $('#replay')
const query = $('#query')
let current = -1,
  lastRandom = -1,
  filter = 'All',
  collection = stories
let basePage = 'map',
  previewing
const preview = $('#preview')
function peek(place) {
  if (
    mapArea.classList.contains('overview') ||
    mobile.matches ||
    reader.open ||
    replay.open ||
    guide.open ||
    mapArea.hidden
  )
    return
  const list = byPlace(place),
    s = list[0]
  if (!s) return
  previewing = place
  const excerpt =
    s.text.match(/^.{38,104}?[.!?](?= |$)/)?.[0] || s.text.slice(0, 95).replace(/\s+\S*$/, '') + '…'
  preview.innerHTML =
    '<div class="preview-top"><img class="preview-image" src="' +
    clayArt(s) +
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
  el.addEventListener('click', () => openStory(byPlace(getPlace())[0], getPlace()))
}
const pins = [
  ['Derby', 389, 343],
  ['Manchester', 323, 282],
  ['Devon', 168, 540],
  ['Exeter', 212, 581],
  ['Woking', 468, 517],
  ['Heathrow', 477, 500],
  ['London', 505, 497],
  ['Croydon', 507, 511],
  ['England', 354, 337, true],
  ['USA', -5850, 1700, true],
  ['Australia', 12030, 7170, true],
].map(([place, x, y, global = false], index) => {
  const node = document.createElement('div')
  node.className = 'marker'
  node.style.setProperty('--order', index)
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
  if (!global) mountWalker(node, place)
  if (place === 'Heathrow') node.classList.add('child')
  if (place === 'England') {
    btn.setAttribute('aria-label', 'Return to England')
    btn.onclick = () => changeZoom(0)
  } else if (global) {
    btn.onclick = () => (destination === place ? openStory(entries[0], place) : visit(place))
  } else hook(btn, () => place)
  return { global, place, x, y, node, lead: node.querySelector('.lead'), line: node.querySelector('line') }
})

$('#place-count').textContent = pins.length - 1 + ' places'
hook($('#flight-pin'), () => 'Heathrow')
const layers = [
  { img: $('#britain'), left: -1900, top: -1100, width: 4500, height: 2900 },
  { img: $('#europe'), left: -6200, top: -3010, width: 13400, height: 9600 },
  { img: $('#world'), left: -14964, top: -3011.2, width: 30960, height: 15490 },
]
function drawLand(x, y, w, h, scale) {
  const best =
    layers.find(
      ({ left, top, width, height }) =>
        x + left * scale <= 0 &&
        y + top * scale <= 0 &&
        x + (left + width) * scale >= w &&
        y + (top + height) * scale >= h,
    ) || layers.at(-1)
  for (const layer of layers) layer.img.hidden = layer !== best || !layer.img.naturalWidth
  const { img, left, top, width, height } = best
  if (img.naturalWidth)
    img.style.transform =
      'translate(' +
      (x + left * scale) +
      'px,' +
      (y + top * scale) +
      'px) scale(' +
      (width * scale) / img.naturalWidth +
      ',' +
      (height * scale) / img.naturalHeight +
      ')'
  const route = $('#airway')
  route.hidden = zoom > worldZoom * 2
  if (!route.hidden) {
    route.style.left = x - 5850 * scale + 'px'
    route.style.top = y - 1100 * scale + 'px'
    route.style.width = 6327 * scale + 'px'
    route.style.height = 2800 * scale + 'px'
  }
}
for (const { img } of layers)
  img.addEventListener('load', () => {
    if (!mapArea.hidden) renderMap()
  })
const regions = [
  ['North America', -8750, 500],
  ['South America', -4570, 6600],
  ['Africa', 2200, 4870],
  ['Asia', 8350, 1420],
  ['Antarctica', 550, 11700],
  ['Atlantic Ocean', -2850, 3810, true],
  ['Indian Ocean', 7420, 6820, true],
  ['Pacific Ocean', -11400, 5880, true],
].map(([title, x, y, sea]) => {
  const label = document.createElement('span')
  label.textContent = title
  if (sea) label.classList.add('ocean')
  $('#world-labels').append(label)
  return { label, x, y }
})
const destinations = {
  USA: {
    title: 'US East Coast',
    pin: 'New Jersey',
    file: 'east-coast',
    point: [0, 0],
    labels: [
      ['New York', 21, -31, 57, 6],
      ['Philadelphia', -20, 5, -63, 15],
      ['Boston', 127, -109, 12, -9],
      ['Washington DC', -88, 54, -24, 45],
      ['Baltimore', -72, 36, -52, 18],
      ['Providence', 115, -83, 25, 1],
      ['Pittsburgh', -194, -18, 8, -15],
      ['Raleigh', -145, 201, 10, 10],
      ['Toronto', -172, -169, 10, -8],
      ['USA', -165, -108],
      ['Atlantic Ocean', 142, 128],
    ],
  },
  Australia: {
    title: 'Australia',
    pin: 'Tasmania',
    file: 'australia-region',
    point: [188, 260],
    labels: [
      ['Melbourne', 164, 184, -76, 19],
      ['Sydney', 258, 117, 12, -10],
      ['Brisbane', 285, 8, 14, 1],
      ['Darwin', -47, -247, -12, -10],
      ['Perth', -272, 84, 9, 20],
      ['Adelaide', 69, 135, -13, -14],
      ['Alice Springs', -2, -56, 0, 20],
      ['AUSTRALIA', -67, 76],
      ['Indian Ocean', -234, 212],
    ],
  },
}
// Keep type legible while the coast scales, allowing labels to move to the other side of a city.
let coastLabels = []
function prepareLabels(area) {
  const layer = $('#coast-labels')
  layer.replaceChildren()
  coastLabels = area.labels.map(([name, x, y, dx, dy]) => {
    const node = document.createElementNS(layer.namespaceURI, 'g')
    const city = dx !== undefined
    const style = city
      ? 'paint-order="stroke" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"'
      : name.endsWith('Ocean')
        ? 'fill="#368bb0" font-style="italic" font-size="17"'
        : 'fill="#508859" letter-spacing="3" font-size="19"'
    if (city)
      node.innerHTML =
        '<path stroke="#587879" stroke-dasharray="3 3"/><circle fill="#425b59" stroke="white" stroke-width="2" r="3.6"/>'
    node.insertAdjacentHTML('beforeend', '<text dominant-baseline="central" ' + style + '></text>')
    const label = node.lastElementChild
    label.textContent = name
    layer.append(node)
    return { node, label, x, y, dx, dy, city, width: label.getComputedTextLength() }
  })
}
function placeLabels(left, top, w, h, pinX, pinY, size) {
  const k = clamp(scale, 0.81, 1.24)
  const boxes = [
    [pinX - 1.1 * size, pinY - 1.24 * size, pinX + 1.1 * size, pinY + 0.7 * size],
    [0, 0, w < 640 ? 245 : 380, w < 640 ? 72 : 98],
    [w - (w < 640 ? 60 : 110), 0, w, 185],
  ]
  for (const { node, label, x, y, dx, dy, city, width } of coastLabels) {
    const px = left + x * scale,
      py = top + y * scale
    node.style.display = 'none'
    if (px < 4 || px > w - 4 || py < 4 || py > h - 4) continue
    const options = city
      ? [
          [dx, dy],
          [-dx, dy],
          [-9, -17],
          [9, -17],
          [0, 18],
        ]
      : [[0, 0]]
    for (const [a, b] of options) {
      const tx = a + (Math.sign(a) * width) / 2
      const l = px + (tx - width / 2) * k - 4,
        r = l + width * k + 8
      const t = py + b * k - 12 * k,
        bottom = t + 24 * k
      if (l < 4 || r > w - 4 || t < 4 || bottom > h - 4) continue
      if (boxes.some(([x1, y1, x2, y2]) => l < x2 && r > x1 && t < y2 && bottom > y1)) continue
      boxes.push([l, t, r, bottom])
      node.style.display = ''
      node.setAttribute('transform', 'translate(' + px + ' ' + py + ') scale(' + k + ')')
      if (city) node.firstChild.setAttribute('d', 'M0 0L' + a + ' ' + b)
      label.setAttribute('x', tx - width / 2)
      label.setAttribute('y', b)
      break
    }
  }
}
let destination = null
function visit(place) {
  stopZoom()
  unpeek()
  clearTimeout(recenterTimer)
  $('#return-note').hidden = true
  destination = place
  const area = destinations[place]
  mapArea.classList.toggle('overseas', !!area)
  $('#regional').hidden = $('#destination').hidden = !area
  shiftX = shiftY = 0
  zoom = zoomTarget = 1
  if (area) {
    $('#local-coast').src = 'assets/' + area.file + '.svg?v=2'
    prepareLabels(area)
    $('#region-heading').textContent = area.title
    $('#region-count').textContent = byPlace(place).length + ' sightings'
  }
  viewport.setAttribute(
    'aria-label',
    area
      ? area.title + '. Use plus and minus to zoom. Home returns to England.'
      : 'Map centred on England. Select Australia or the USA to zoom in overseas.',
  )
  layout()
  viewport.focus({ preventScroll: true })
}
function renderDestination(w, h) {
  const area = destinations[destination]
  const [px, py] = area.point
  const us = destination === 'USA'
  const mobile = w < 640
  const k = us
    ? Math.max(w / 1220, Math.min(w / 505, (h - 100) / 540))
    : Math.min((w - 26) / 700, (h - 126) / 610)
  const base = Math.max(0.31, k)
  const top = mobile ? 65 : 28
  const cx = w / 2
  const cy = (h + top) / 2
  scale = base * zoom
  shiftX = clamp(shiftX, -0.44 * w, 0.44 * w)
  shiftY = clamp(shiftY, -0.44 * h, 0.44 * h)
  const offset = base * (1 - (zoom - 1) / 1.6)
  const left = cx - px * (scale - offset) + shiftX
  const y = cy - py * (scale - offset) + shiftY
  $('#local-coast').style.transform =
    'translate(' + left + 'px,' + y + 'px) scale(' + scale + ') translate(-50%, -50%)'
  const p = pins.find((p) => p.place === destination)
  for (const pin of pins) pin.node.hidden = pin !== p
  p.node.style.left = left + px * scale + 'px'
  p.node.style.top = y + py * scale + 'px'
  p.node.querySelector('.place-label').textContent = area.pin
  p.node.querySelector('button').tabIndex = 0
  p.node.querySelector('button').setAttribute('aria-label', 'Open ' + destination + ' sightings')
  p.lead.style.display = 'none'
  const pinSize = clamp(w / 16, 46, 74)
  $('#places').style.setProperty('--size', pinSize + 'px')
  placeLabels(left, y, w, h, left + px * scale, y + py * scale, pinSize)
  $('#zoom-in').disabled = zoom >= 2.6
  $('#zoom-out').disabled = zoom <= 1
  $('#world-view').title = 'Show the world'
  $('#world-view').setAttribute('aria-pressed', 'false')
  $('#world-view').setAttribute('aria-label', 'Show the world')
}
$('#inset').onclick = () => visit('Australia')
$('#us-inset').onclick = () => visit('USA')
$('#home-map').onclick = () => visit(null)
$('#map-tab').addEventListener('click', () => {
  if (destination || zoom !== 1) visit(null)
})
let scale = 1,
  zoom = 1,
  shiftX = 0,
  shiftY = 0,
  centreX,
  centreY,
  size,
  fit,
  worldZoom = 0.035
function layout() {
  if (mapArea.hidden) return
  stopZoom()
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

  const wasWorld = zoom === worldZoom
  worldZoom = Math.min((w - 26) / 30960, (h - 38) / 15490) / fit
  zoom = wasWorld ? worldZoom : Math.max(worldZoom, zoom)
  renderMap()
}
function renderMap() {
  const w = viewport.clientWidth,
    h = viewport.clientHeight
  if (destination) {
    mapArea.classList.remove('overview', 'full-world')
    renderDestination(w, h)
    return
  }
  scale = fit * zoom
  const overview = zoom < 0.8
  const blend = clamp((1 - zoom) / 0.44, 0, 1)
  const focus = clamp((worldZoom * 3 - zoom) / (worldZoom * 2), 0, 1)
  shiftX = clamp(shiftX, -w * 0.78, w * 0.78)
  shiftY = clamp(shiftY, -h * 0.78, h * 0.78)
  const x = centreX + (w / 2 - centreX) * blend - (354 + 162 * focus) * scale + shiftX
  const y = centreY + (h / 2 - centreY) * blend - (337 + 4396.8 * focus) * scale + shiftY
  mapArea.classList.toggle('overview', overview)
  mapArea.classList.toggle('full-world', zoom <= worldZoom * 1.14)
  drawLand(x, y, w, h, scale)
  $('#geography').style.opacity = clamp((zoom - 0.16) / 0.5, 0, 1)
  $('#geography').style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')'
  const worldButton = $('#world-view')
  worldButton.title = overview ? 'Return to England' : 'Show the world'
  worldButton.setAttribute('aria-label', worldButton.title)
  worldButton.setAttribute('aria-pressed', String(overview))
  $('#world-labels').hidden = zoom > worldZoom * 4 || w < 665
  if (!$('#world-labels').hidden)
    for (const { label, x: lx, y: ly } of regions) {
      label.style.left = x + lx * scale + 'px'
      label.style.top = y + ly * scale + 'px'
    }
  $('#places').style.setProperty('--size', (overview ? clamp(w / 26, 32, 51) : size) + 'px')
  const narrow = w < 580
  const step = Math.max(size * 1.48, 61)
  for (const p of pins) {
    p.node.hidden = p.global !== overview
    if (p.node.hidden) continue
    if (p.global && p.place !== 'England') {
      p.node.querySelector('.place-label').textContent = p.place
      p.node.querySelector('button').setAttribute('aria-label', 'Zoom to ' + destinations[p.place].title)
    }
    let dx = 0,
      dy = 0
    const gap = Math.max(0, step - 20 * scale)
    const lift = Math.max(0, 2.43 * size + (narrow ? 36 : 32) - 163 * scale)
    if (p.place === 'Derby') dy = -lift
    if (p.place === 'Manchester') {
      dx = -Math.max(size * 0.92, 95 - 66 * scale)
      dy = -size * 0.55 - lift
    }
    if (p.place === 'Devon') {
      dx = -Math.max(size * 0.82, 58 - 44 * scale)
      if (!mobile.matches && w < 940)
        dx = Math.max(dx, profile.offsetLeft + profile.offsetWidth + 40 - x - p.x * scale)
      dy = -size * 1.05 - (!mobile.matches && w < 940 ? 17 : 0)
    }
    if (p.place === 'Heathrow') {
      dx = -Math.max(0, Math.max(size * 1.97, 78) - 28 * scale)
      dy = -Math.max(0, 1.24 * size - 6 * scale) - (narrow ? 3 : 0)
    }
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
    p.node.querySelector('button').tabIndex = px < 0 || px > w || py < 0 || py > h ? -1 : 0
    p.node.style.left = px + 'px'
    p.node.style.top = py + 'px'
    p.lead.style.display = Math.abs(dx) + Math.abs(dy) > 11 ? 'block' : 'none'
    p.line.setAttribute('x2', -dx)
    p.line.setAttribute('y2', -dy)
    p.lead.lastChild.setAttribute('cx', -dx)
    p.lead.lastChild.setAttribute('cy', -dy)
  }
}
function zoomTo(value) {
  stopZoom()
  if (!destination) return
  zoom = clamp(value, 1, 2.6)
  shiftX = shiftY = 0
  unpeek()
  renderMap()
}
// Drive land and pin positions from the same frame, even on repeated button presses.
let frame = 0,
  zoomTarget = 1
function stopZoom() {
  cancelAnimationFrame(frame)
  frame = 0
}
function changeZoom(factor) {
  if (destination && !factor) return visit(null)
  if (destination && factor === 'world') visit(null)
  if (typeof factor === 'number' && factor && !destination) return
  $('#return-note').hidden = true
  const from = zoom,
    x = shiftX,
    y = shiftY
  zoomTarget =
    factor === 'world' ? worldZoom : factor ? clamp((frame ? zoomTarget : zoom) * factor, 1, 2.6) : 1
  const duration = Math.min(780, 260 + Math.abs(Math.log(zoomTarget / from)) * 145)
  const start = performance.now()
  stopZoom()
  unpeek()
  function draw(time) {
    const progress = reducedMotion.matches ? 1 : clamp((time - start) / duration, 0, 1)
    const eased = 1 - (1 - progress) ** 3
    zoom = progress === 1 ? zoomTarget : from * (zoomTarget / from) ** eased
    shiftX = x * (1 - eased)
    shiftY = y * (1 - eased)
    renderMap()
    frame = progress === 1 ? 0 : requestAnimationFrame(draw)
  }
  draw(start)
}
let recenterTimer, noteTimer
function checkBounds() {
  clearTimeout(recenterTimer)
  if (pointers.size || frame || mapArea.hidden) return
  const distance = Math.hypot(shiftX / viewport.clientWidth, shiftY / viewport.clientHeight)
  if (distance < 0.002) return
  if (destination && distance < 0.32) return
  if (!destination && distance < 0.22) {
    changeZoom(0)
    return
  }
  changeZoom(0)
  const note = $('#return-note')
  note.hidden = false
  clearTimeout(noteTimer)
  noteTimer = setTimeout(() => {
    note.hidden = true
  }, 1850)
}
$('#world-view').onclick = () => changeZoom((frame ? zoomTarget : zoom) < 0.8 ? 0 : 'world')
$('#reset').onclick = () => changeZoom(0)
$('#zoom-in').onclick = () => changeZoom(1.4)
$('#zoom-out').onclick = () => changeZoom(1 / 1.4)
viewport.onwheel = (e) => {
  e.preventDefault()
  if (!destination) {
    if (zoom < 0.8 && e.deltaY < 0) changeZoom(0)
    return
  }
  zoomTo(zoom * Math.exp(-clamp(e.deltaY, -120, 120) * 0.002))
  clearTimeout(recenterTimer)
  recenterTimer = setTimeout(checkBounds, 180)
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
  if (e.button !== 0 || e.target.closest('button') || frame) return
  stopZoom()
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
  if (destination && p.d && lastDrag.d) zoomTo((zoom * p.d) / lastDrag.d)
  shiftX += p.x - lastDrag.x
  shiftY += p.y - lastDrag.y
  lastDrag = p
  renderMap()
})
function release(e) {
  if (!pointers.delete(e.pointerId)) return
  lastDrag = dragPoint()
  if (!pointers.size) {
    viewport.classList.remove('drag')
    checkBounds()
  }
}
for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) viewport.addEventListener(ev, release)
viewport.addEventListener('keydown', (e) => {
  const commands = {
    Escape: () => changeZoom(0),
    '+': () => changeZoom(1.28),
    '=': () => changeZoom(1.28),
    '-': () => changeZoom(1 / 1.28),
    Home: () => changeZoom(0),
    ArrowRight: () => (shiftX -= 50),
    ArrowLeft: () => (shiftX += 50),
    ArrowUp: () => (shiftY += 50),
    ArrowDown: () => (shiftY -= 50),
  }
  if (Object.hasOwn(commands, e.key)) {
    e.preventDefault()
    if (e.key.startsWith('Arrow')) stopZoom()
    commands[e.key]()
    renderMap()
    if (e.key.startsWith('Arrow')) checkBounds()
  }
})
function drawGallery() {
  const normal = (value) =>
    value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
  const terms = normal(query.value.trim()).split(/\s+/)
  const pool =
    filter === 'Animated'
      ? stories.filter((s) => animations[s.id])
      : filter === 'All'
        ? stories
        : byPlace(filter)
  collection = pool.filter((s) => {
    const line = normal(
      [s.place, s.title, s.text, s.date, s.category, '#' + s.number, ...s.facts.flat()].join(' '),
    )
    return terms.every((term) => line.includes(term))
  })
  $('#matches').textContent = collection.length + (collection.length === 1 ? ' report' : ' reports')
  $('#gallery .random').disabled = !collection.length
  $('#filters').replaceChildren()
  for (const label of ['All', 'Animated', ...places]) {
    const btn = document.createElement('button')
    btn.textContent = label
    btn.setAttribute('aria-pressed', String(filter === label))
    btn.onclick = () => {
      if (label === 'Animated' || filter === 'Animated')
        history.replaceState(null, '', label === 'Animated' ? '#animations' : '#all')
      filter = label
      drawGallery()
      $('#filters [aria-pressed=true]').focus({ preventScroll: true })
    }
    $('#filters').append(btn)
  }

  $('#stories').innerHTML =
    collection
      .map(
        (s) =>
          '<a class="tile" href="#sighting/' +
          s.id +
          '">' +
          picture(s, true) +
          (animations[s.id] ? '<span class="action-tag">Animated</span>' : '') +
          point(s.place, 'Report ' + s.number) +
          '<h3>' +
          s.title +
          '</h3></a>',
      )
      .join('') ||
    '<div class="no-results"><h3>No matching reports</h3><button class="primary" id="clear-all">Show all reports</button></div>'
  if (!collection.length)
    $('#clear-all').onclick = () => {
      filter = 'All'
      query.value = ''
      history.replaceState(null, '', '#all')
      drawGallery()
      query.focus()
    }
}
function clayPicture(s, lazy = false) {
  const alt = attr(animations[s.id] || s.alt)
  return `<div class="picture clay"><img src="${clayArt(s)}" ${lazy ? 'loading="lazy"' : ''} alt="${alt}"></div>`
}
function picture(s, lazy = false) {
  if (lazy) return clayPicture(s, true)
  const pos =
    s.panel == null
      ? ''
      : ' style="--x:' + (-0.5 - (s.panel % 2) * 50) + '%;--y:' + (-0.5 - Math.floor(s.panel / 2) * 50) + '%"'
  return (
    '<div class="picture' +
    (pos ? ' sheet' : '') +
    '"' +
    pos +
    '><img src="' +
    art(s) +
    '"' +
    ' alt="' +
    attr(s.alt) +
    '"></div>'
  )
}

query.oninput = drawGallery
function openStory(s, group) {
  if (!s) return
  unpeek()
  history.pushState({ from: basePage, group, internal: true }, '', '#sighting/' + s.id)
  router()
}
$('#stories').onclick = (e) => {
  const a = e.target.closest('a')
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return
  e.preventDefault()
  openStory(stories.find((s) => s.id === a.hash.split('/')[1]))
}

function getList() {
  const group = history.state?.group
  if (group && byPlace(group).length > 1 && stories[current]?.place === group) return byPlace(group)
  return basePage === 'all' && collection.length > 1 && collection.includes(stories[current])
    ? collection
    : stories
}
function showStory(s) {
  $('.stage video')?.pause()
  current = stories.indexOf(s)
  const list = getList()
  document.title = s.title + ' | Rob Sightings'
  const scene = sceneFor(s.id)
  const derby = s.place === 'Derby'
  const stamp = '<span class="ref">Incident ' + s.number + '</span>'
  const rows = s.facts.map(([label, val]) => '<div><dt>' + label + '</dt><dd>' + val + '</dd></div>').join('')
  const cta = derby
    ? '<a href="#derby" class="reconstruct">' +
      icon('receipt') +
      'Watch the Derby dinner' +
      icon('arrow') +
      '</a>'
    : ''
  const date = s.date
  $('#page').innerHTML =
    '<div class="report-media"><div class="stage">' +
    picture(s) +
    (scene || clayPicture(s)) +
    '</div>' +
    '<div class="scene-controls"><button class="scene-toggle">View illustration</button>' +
    (scene ? '<button class="scene-pause"></button>' : '') +
    '</div>' +
    '</div><div class="story-copy"><div class="file-meta">' +
    stamp +
    '<span>' +
    s.category +
    '</span></div>' +
    '<h2 id="story-title">' +
    s.title +
    '</h2>' +
    point(s.place, date) +
    '<p>' +
    s.text +
    '</p>' +
    cta +
    '</div><dl class="facts">' +
    rows +
    '</dl>'
  if (scene) mountReportFilm(s)
  else {
    const original = $('.stage .picture')
    const clay = $('.stage .clay')
    const toggle = $('.scene-toggle')
    original.hidden = true
    toggle.onclick = () => {
      original.hidden = !original.hidden
      clay.hidden = !original.hidden
      toggle.textContent = original.hidden ? 'View illustration' : 'View clay model'
    }
  }
  const label = list === stories ? 'Archive' : history.state?.group || (filter === 'All' ? 'Results' : filter)
  $('#counter').innerHTML =
    '<span>' + label + ' · ' + (list.indexOf(s) + 1) + ' of ' + list.length + '</span>'
  if (!reader.open) reader.showModal()
  reader.scrollTop = 0
  $('#page').scrollTop = 0
}

function step(delta) {
  const list = getList(),
    index = list.indexOf(stories[current])
  const s = list[(index + delta + list.length) % list.length]
  history.replaceState(history.state, '', '#sighting/' + s.id)
  showStory(s)
  if (!reducedMotion.matches)
    $('#page').animate(
      [
        { transform: 'translateX(' + delta * 15 + 'px)', opacity: 0.5 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 180, easing: 'ease-out' },
    )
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
  if (hash === 'derby') {
    $('.stage video')?.pause()
    document.title = 'The Derby dinner | Rob Sightings'
    if (!replay.open) startReplay()
    return
  }
  if (replay.open) replay.close()
  const s = stories.find((story) => 'sighting/' + story.id === hash)
  basePage = (s ? history.state?.from : hash) === 'all' || hash === 'animations' ? 'all' : 'map'
  if (hash === 'animations' && filter !== 'Animated') {
    filter = 'Animated'
    query.value = ''
    if (!gallery.hidden) drawGallery()
  }
  if (hash === 'all' && filter === 'Animated') {
    filter = 'All'
    if (!gallery.hidden) drawGallery()
  }
  const all = basePage === 'all'
  if (!all && !s && destination && location.hash === '#map' && mapArea.hidden) visit(null)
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
    $('.stage video')?.pause()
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
for (const d of [reader, guide, replay])
  d.addEventListener('click', (e) => {
    const r = d.getBoundingClientRect()
    if (
      e.target === d &&
      (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    ) {
      if (d === replay) leaveReplay()
      else if (d === reader) closeStory()
      else guide.close()
    }
  })
document.querySelectorAll('.random').forEach(
  (button) =>
    (button.onclick = () => {
      const available = basePage === 'all' ? collection : stories
      const pool = available.length > 1 ? available.filter((s) => s !== stories[lastRandom]) : available
      if (!pool.length) return
      const s = pool[Math.floor(Math.random() * pool.length)]
      lastRandom = stories.indexOf(s)
      openStory(s)
    }),
)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) $('.stage video')?.pause()
})
registerReplay()
window.addEventListener('hashchange', router)
window.addEventListener('resize', layout)
new ResizeObserver(layout).observe(profile)
document.fonts.ready.then(layout)
layout()
router()
