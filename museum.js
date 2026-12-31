'use strict'
// Object centres on the 3:2 restaurant photograph, in percentages.
const exhibits = [
  ['Phone', 'hinge', 70.3, 43, 'The Hinge session'],
  ['Bread', 'loaf', 15.4, 73, 'The Tesco enquiry'],
  ['Duck', 'duck', 82.5, 66, 'The winning dish'],
  ['Coke', 'cola', 40.8, 62, 'Two drinks, one payer'],
  ['Peas', 'dinner', 50.6, 79.5, 'Half a portion'],
  ['Receipt', 'bursary', 71.5, 84.3, 'The final reckoning'],
  ['Exit', 'oils', 93, 21.5, 'The seed oil diagnosis'],
  ['Chris', 'call', 31.5, 40.8, 'The man who made both calls'],
]
const viewedExhibits = new Set()
let chosenExhibit = -1
let returnFilm = false
function inspectExhibit(i, speak = true) {
  const room = $('#museum')
  chosenExhibit = i
  viewedExhibits.add(i)
  const [item, key, , , title] = exhibits[i]
  const [time, , story, , clip, description] = derbyEvents.find((row) => row[4] === key)
  const receipt = key === 'bursary'
  const body = $('#museum-display')
  body.setAttribute('aria-label', 'Exhibit ' + (i + 1) + ' · ' + item)
  body.querySelector('video')?.pause()
  const details = receipt
    ? `<dl class="till-slip">
    <div><dt>Minted peas</dt><dd>£2.75</dd></div>
    <div><dt>Half a portion</dt><dd>137½p</dd></div>
    <div><dt>Rob’s Coke</dt><dd>Paid by Chris</dd></div>
    <div><dt>Rob paid for peas</dt><dd>£0.00</dd></div></dl>`
    : '<p>' + story + '</p>'
  body.innerHTML = `<div class="exhibit-media">${sceneFor(clip, description)}
      <button class="pause-exhibit" aria-label="Pause scene">Ⅱ</button></div>
    <div class="exhibit-notes"><div class="ref">Exhibit ${i + 1} · ${receipt ? 'The bill' : time}</div>
      <h3>${title}</h3>${details}
    </div>`
  const video = body.querySelector('video')
  const pause = body.querySelector('button')
  video.muted = video.loop = true
  const sync = () => {
    pause.textContent = video.paused ? '▶' : 'Ⅱ'
    pause.setAttribute('aria-label', video.paused ? 'Play scene' : 'Pause scene')
  }
  const play = () => video.play().catch(sync)
  video.onpause = video.onplay = sync
  video.onerror = () => (pause.hidden = true)
  pause.onclick = () => {
    if (video.paused) {
      play()
      window.robVoice?.resume()
    } else {
      video.pause()
      window.robVoice?.pause()
    }
  }
  sync()
  if (!reducedMotion.matches) play()
  for (const button of room.querySelectorAll('[data-exhibit]')) {
    const n = Number(button.dataset.exhibit)
    button.setAttribute('aria-pressed', String(n === i))
    button.classList.toggle('inspected', viewedExhibits.has(n))
  }
  // These objects have a second quote to discover away from the film.
  const voice = {
    hinge: 'swiping', loaf: 'tesco', duck: 'steak', cola: 'drink',
    dinner: 'money', bursary: 'receipt', oils: 'headache', call: 'booking',
  }[key]
  if (speak) window.robVoice?.play(voice, body)
  $('#next-exhibit').innerHTML = 'Next exhibit ' + icon('arrow')
  $('#exhibit-status').textContent =
    viewedExhibits.size === exhibits.length
      ? 'All eight inspected'
      : viewedExhibits.size + ' of ' + exhibits.length + ' inspected'
  $('#exhibit-announcement').textContent = 'Exhibit ' + (i + 1) + ', ' + item + '. ' + title
}
function openMuseum() {
  const room = $('#museum')
  if (room.open) return
  document.title = 'The Derby Dinner Museum | Rob Sightings'
  const dots = exhibits
    .map(
      ([name, , x, y], i) =>
        `<button class="exhibit-pin" style="left:${x}%;top:${y}%" aria-label="Inspect ${name}" data-exhibit="${i}"><b>${i + 1}</b><span>${name}</span></button>`,
    )
    .join('')
  room.innerHTML = `<div class="museum-head">
      <div><div class="ref">Derby · 10 July 2026</div><h2 id="museum-title">The Derby Dinner Museum</h2></div>
      <button class="square exit" aria-label="Close museum" autofocus>${icon('close')}</button>
    </div>
    <div class="museum-grid">
      <div class="exhibit-room">
        <div class="exhibit-photo">
          <img src="assets/films/museum.webp" width="1536" height="1024" alt="Chris and Rob at their table in Derby. Rob has his phone out.">
          ${dots}
        </div>
        <div class="exhibit-caption"><span>Pick an object to inspect it</span><span id="exhibit-status">0 of 8 inspected</span></div>
      </div>
      <section id="museum-display">
        <div class="exhibit-guide">${icon('museum-icon')}<h3>Table for two</h3>
          <p>Chris booked the table. Rob brought Hinge. Eight exhibits tell the story of their evening in Derby.</p>
        </div>
      </section>
    </div>
    <div class="museum-footer">
      <button id="museum-film">${icon('receipt')}<span>${replay.open ? 'Back to dinner' : 'Watch the dinner'}</span></button>
      <button id="next-exhibit">Start tour ${icon('arrow')}</button>
    </div>
    <span class="sr-only" id="exhibit-announcement" aria-live="polite"></span>`
  const next = () => inspectExhibit((chosenExhibit + 1) % exhibits.length)
  $('#next-exhibit').onclick = next
  for (const btn of room.querySelectorAll('[data-exhibit]'))
    btn.onclick = () => inspectExhibit(Number(btn.dataset.exhibit))
  $('#museum-film').onclick = () => {
    if (replay.open) return leaveMuseum()
    history.replaceState(history.state?.museum ? { reconstruction: true } : null, '', '#derby')
    router()
    voiceScene()
  }
  room.querySelector('.exit').onclick = leaveMuseum
  room.onkeydown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      if (e.key === 'ArrowRight') next()
      else inspectExhibit(chosenExhibit <= 0 ? exhibits.length - 1 : chosenExhibit - 1)
    }
  }
  room.oncancel = (e) => {
    e.preventDefault()
    leaveMuseum()
  }
  room.onclick = (e) => {
    const r = room.getBoundingClientRect()
    if (
      e.target === room &&
      (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    )
      leaveMuseum()
  }
  room.onclose = () => {
    room.querySelector('video')?.pause()
    if (returnFilm && replay.open && location.hash === '#derby') playFilm()
    returnFilm = false
  }
  room.showModal()
  if (chosenExhibit >= 0) inspectExhibit(chosenExhibit, false)
  room.scrollTop = 0
}
function leaveMuseum() {
  window.robVoice?.stop()
  if (history.state?.museum) history.back()
  else {
    history.replaceState(null, '', '#map')
    router()
  }
}
document.addEventListener('click', (e) => {
  if (!e.target.closest('a[href="#museum"]') || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  returnFilm = !!(replay.open && !document.querySelector('#shot video')?.paused)
  history.pushState({ museum: true }, '', '#museum')
  router()
})
