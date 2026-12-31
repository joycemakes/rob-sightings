'use strict'
// Message times are in British Summer Time. The walk uses elapsed minutes.
const derbyEvents = [
  [
    '17:49',
    'Forty minutes to go',
    'Rob reckoned Chris would be in Derby in forty minutes. It was Chris’s first visit. Getting him to Derby by train would prove considerably simpler than getting Rob down one street on foot.',
    0,
    'wait',
    'Rob scans the platform and checks his phone.',
  ],
  [
    '18:14',
    'The delay',
    'Chris let Rob know about the delay and worked out he’d need a taxi. Within six minutes Rob wanted to know where Chris had got off and why. A remarkably thorough investigation into a journey he wasn’t on.',
    0,
    'delay',
    'Chris checks his phone on the train. Rob scowls at his own.',
  ],
  [
    '18:44',
    'Chris arrives in Derby',
    'At 18:44 Rob announced there was no sign of Chris. By 18:52 the pair had taken a photograph together. With Chris in town, the evening finally had somebody to organise it.',
    0,
    'photo',
    'Chris and Rob pose for a photograph at the station.',
  ],
  [
    'The walk · 0 min',
    'One table for two',
    'Rob was pushing for a kebab chain. Chris found a restaurant ten minutes away and sorted out a table with one phone call. All Rob had to do was walk for ten minutes. He managed five.',
    1,
    'phone',
    'Chris rings ahead while Rob watches.',
  ],
  [
    'About 5 min',
    'The second call',
    'Rob wanted Chris to ring again to confirm they were still coming. When Chris quite reasonably declined, Rob stopped walking. Chris made the call. It was the only way to get the obstruction off the pavement.',
    1,
    'call',
    'Rob folds his arms and Chris gets back on the phone.',
  ],
  [
    'About 10 min',
    'A generous use of “we”',
    '“Hi, we are the people that called ahead.” Chris handled the introductions. It was sporting of him to include Rob, whose contribution to the booking had been to stand still in the street.',
    2,
    'welcome',
    'Chris greets the host at the restaurant while Rob hangs back.',
  ],
  [
    '19:59',
    'Other people’s money',
    'Rob invited the group to choose his dinner. Anyone voting for the chateaubriand would have to cover the shortfall. Even at the menu stage he was exploring ways of getting somebody else to pay.',
    3,
    'menu',
    'Rob peers over the menu at Chris.',
  ],
  [
    '20:03',
    'The duck',
    'Four minutes later Rob announced he’d got the duck. The chateaubriand had made it as far as a vote. Getting Rob to put his money where his mouth was proved considerably harder than getting the duck in there.',
    3,
    'duck',
    'Rob beams over a plate of duck beside Chris and his steak.',
  ],
  [
    'Throughout dinner',
    'Rob goes on Hinge',
    'Chris had sorted out a table for two. Rob spent the meal swiping on Hinge instead of talking to him. Presumably he was looking for somebody to go out for dinner with.',
    3,
    'hinge',
    'Rob swipes on his phone. Chris gives the camera a knowing look.',
  ],
  [
    'At the table',
    'The bread bore',
    'Chris explained that restaurants often buy their bread in. That settled the matter for everyone except Rob, who kept trying to trace this particular loaf back to Tesco.',
    3,
    'loaf',
    'Rob inspects a slice of bread and brandishes it at Chris.',
  ],
  [
    '20:15',
    'One Coke each',
    'Chris had a Coke and picked up the tab for Rob’s as well. A small courtesy between friends. We can put a fairly precise figure on what it would have cost Rob to return the gesture.',
    3,
    'cola',
    'Rob drinks his Coke through a straw.',
  ],
  [
    '20:58',
    'A further update',
    'Rob reported that his feet had got a bit hot and he’d cooled them off in the restaurant. That was the update. At 20:58 on a Friday night he thought people needed it.',
    3,
    'feet',
    'Two brown shoes fidget below the table.',
  ],
  [
    'The bill',
    'The disputed 137½p',
    'Rob wanted the bill itemised over half a portion of peas. His remarkable eye for detail deserted him at the line for his own Coke. Chris paid.',
    4,
    'dinner',
    'Rob points at the peas. Chris rolls his eyes.',
  ],
  [
    'Leaving the restaurant',
    'The seed oil diagnosis',
    'On the way out, Rob complained of a headache and blamed seed oils, which he normally avoids. Chris had just sat through the bread inquiry and an itemised audit of his peas. Rob had the headache.',
    5,
    'oils',
    'Rob puts a hand to his temple outside the restaurant. Chris looks on.',
  ],
  [
    '21:59',
    'Back at the hotel',
    'By the time Rob got back to his hotel, Chris had sorted out dinner and treated him to a drink. Rob had successfully defended his personal fortune against half a ramekin of peas.',
    5,
    'hotel',
    'Rob yawns on the edge of the hotel bed.',
  ],
  [
    '11 July · 10:32',
    'A statement is due',
    'Someone had put up money for the dinner. Rob announced that once he was settled in Manchester he’d make a statement about it. He’d issued a statement about issuing a statement.',
    5,
    'promise',
    'Rob taps his phone with great solemnity.',
  ],
  [
    '11 July · 22:12',
    'An unsuitable recipient',
    'Rob declared the restaurant unworthy of the dinner bursary. He’d keep it in PayPal for a better occasion or send it back. A close shave. The dinner money had very nearly been spent on dinner.',
    5,
    'bursary',
    'Rob hugs his wallet, with a final glimpse of the bill and the Coke.',
  ],
]
const stops = [
  [13, 36, 'Station'],
  [30, 50, 'Walk'],
  [46, 62, 'Entrance'],
  [66, 43, 'Our table'],
  [90, 68, 'Till'],
  [87, 18, 'Afterwards'],
]
let stageIndex = 0
let running = false
let sceneSpoken = false
let pausedByUser = false
let fallbackTimer = 0
function plan() {
  const links = stops.map(
    ([x, y, label], i) =>
      `<button data-zone="${i}" style="left:${x}%;top:${y}%"><b>${i + 1}</b><span>${label}</span></button>`,
  )
  return `<div class="plan" id="route-map" hidden>
    <img src="assets/films/route.webp" alt="Miniature plan of the walk from the station to the restaurant">
    ${links.join('')}</div>`
}
function updateButtons() {
  const film = $('#shot video')
  const last = stageIndex === derbyEvents.length - 1
  // Single scenes repeat. The full dinner uses each clip's ended event to advance.
  film.loop = !running
  $('#run-replay').textContent = running
    ? 'Pause'
    : last
      ? 'Replay'
      : stageIndex
        ? 'Play from here'
        : 'Play dinner'
  $('#run-replay').setAttribute(
    'aria-label',
    running ? 'Pause dinner' : last ? 'Replay dinner' : 'Play dinner from this scene',
  )
  $('#pause-shot').textContent = film.paused ? 'Play scene' : 'Pause scene'
  $('#pause-shot').hidden = running || !$('#route-map').hidden || !!film.error
}
function voiceScene() {
  if (!sceneSpoken) sceneSpoken = window.robVoice?.play(derbyEvents[stageIndex][4], $('#shot'))
  else window.robVoice?.resume()
}
function stopPlayback(pause = false) {
  pausedByUser = pause === true
  if (pausedByUser) window.robVoice?.pause()
  else window.robVoice?.stop()
  clearTimeout(fallbackTimer)
  running = false
  const film = $('#shot video')
  if (film) {
    film.pause()
    updateButtons()
  }
}
function nextFilm() {
  if (!running || !replay.open) return
  if (stageIndex < derbyEvents.length - 1) return displayEvent(stageIndex + 1)
  stopPlayback()
  if (!reducedMotion.matches && !$('#shot video').error) playFilm()
}
function playFilm() {
  const film = $('#shot video')
  if (film.error) {
    if (running) fallbackTimer = setTimeout(nextFilm, 6500)
    return
  }
  film.play().catch(() => {
    if (film.isConnected && !film.error && film.paused) stopPlayback()
  })
}
function showPlan(show) {
  if (show) stopPlayback()
  $('#route-map').hidden = !show
  $('#shot').hidden = show
  $('#show-plan').setAttribute('aria-expanded', String(show))
  $('#show-plan').innerHTML = icon(show ? 'eye' : 'map') + (show ? 'Back to scene' : 'Explore route')
  updateButtons()
}
function displayEvent(index, speak = true) {
  sceneSpoken = false
  pausedByUser = false
  stageIndex = Math.max(0, Math.min(derbyEvents.length - 1, index))
  const [when, what, details, zone, clip, alt] = derbyEvents[stageIndex]
  $('#shot video')?.pause()
  $('#shot').innerHTML = sceneFor(clip, alt)
  const film = $('#shot video')
  film.muted = true
  film.onended = () => {
    if (!film.isConnected) return
    if (running) nextFilm()
    else updateButtons()
  }
  film.onpause = film.onplay = updateButtons
  film.onerror = () => {
    if (!film.isConnected) return
    updateButtons()
    if (running) fallbackTimer = setTimeout(nextFilm, 6500)
  }
  $('#event').innerHTML = `<div class="when">${when}</div><h3>${what}</h3><p>${details}</p>`
  $('#meal-bill').hidden = zone !== 4
  $('#meal-bill').open = zone === 4 && !matchMedia('(max-width:750px) and (max-height:730px)').matches
  $('#earlier').disabled = stageIndex === 0
  $('#later').disabled = stageIndex === derbyEvents.length - 1
  $('#progression').textContent = stageIndex + 1 + ' / ' + derbyEvents.length
  $('#setting').textContent = stops[zone][2]
  replay
    .querySelectorAll('[data-zone]')
    .forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === zone)))
  replay.querySelectorAll('[data-stop]').forEach((btn, i) => {
    btn.setAttribute('aria-current', String(i === stageIndex))
    btn.classList.toggle('read', i < stageIndex)
  })
  showPlan(false)
  $('.replay-scroll').scrollTop = 0
  if (running || !reducedMotion.matches) playFilm()
  if (speak) voiceScene()
}
function jumpTo(index) {
  stopPlayback()
  displayEvent(index)
}
function startReplay() {
  running = false
  const track = derbyEvents.map(
    ([when, what], i) =>
      `<button data-stop="${i}" title="${when} · ${what}" aria-label="${when}, ${what}"></button>`,
  )
  $('#replay-body').innerHTML = `
    <div class="dinner-head"><div class="ref">10 to 11 July 2026</div><h2 id="replay-title">The Derby dinner</h2><a href="#museum" class="open-museum">${icon('museum-icon')}Museum</a></div>
    <div class="replay-scroll">
      <div class="plan-col">
        <div id="shot"></div>${plan()}
        <div class="film-tools">
          <button id="show-plan" aria-expanded="false" aria-controls="route-map"></button>
          <button id="pause-shot" aria-controls="shot"></button>
        </div>
      </div>
      <div class="scene-text">
        <div class="stop-title">${icon('pin')}<span id="setting"></span></div>
        <div id="event" aria-live="polite"></div>
        <details id="meal-bill">
          <summary>Minted peas · £2.75</summary>
          <dl class="facts">
            <div><dt>Half each</dt><dd>137½p</dd></div>
            <div><dt>Chris paid</dt><dd>£2.75</dd></div>
            <div><dt>Rob paid</dt><dd>£0.00</dd></div>
          </dl>
        </details>
      </div>
    </div>
    <div class="replay-foot">
      <div class="track" role="group" aria-label="Dinner timeline">${track.join('')}</div>
      <div class="replay-buttons">
        <button id="earlier" class="square direction" aria-label="Previous event">${icon('arrow')}</button>
        <button id="run-replay" class="primary">Play dinner</button>
        <span id="progression"></span>
        <button id="later" class="square direction" aria-label="Next event">${icon('arrow')}</button>
      </div>
      <small>Message times in BST · Walking times are approximate</small>
    </div>`
  $('#earlier').onclick = () => jumpTo(stageIndex - 1)
  $('#later').onclick = () => jumpTo(stageIndex + 1)
  $('#show-plan').onclick = () => showPlan($('#route-map').hidden)
  $('#pause-shot').onclick = () => {
    if (!$('#shot video').paused) return stopPlayback(true)
    playFilm()
    voiceScene()
  }
  $('#run-replay').onclick = () => {
    if (running) return stopPlayback(true)
    running = true
    if (stageIndex === derbyEvents.length - 1 && !pausedByUser) return displayEvent(0)
    showPlan(false)
    if (!pausedByUser) $('#shot video').currentTime = 0
    pausedByUser = false
    playFilm()
    voiceScene()
  }
  replay.querySelectorAll('[data-stop]').forEach((btn, i) => (btn.onclick = () => jumpTo(i)))
  replay.querySelectorAll('[data-zone]').forEach(
    (btn, i) =>
      (btn.onclick = () => {
        jumpTo(derbyEvents.findIndex((row) => row[3] === i))
        $('#show-plan').focus({ preventScroll: true })
      }),
  )
  replay.showModal()
  displayEvent(0, false)
}
function leaveReplay() {
  stopPlayback()
  if (history.state?.reconstruction) history.back()
  else {
    history.replaceState(null, '', '#map')
    router()
  }
}
function registerReplay() {
  document.addEventListener('click', (e) => {
    if (!e.target.closest('a[href="#derby"]') || e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    unpeek()
    history.pushState({ reconstruction: true }, '', '#derby')
    router()
    voiceScene()
  })
  $('#replay .exit').onclick = leaveReplay
  replay.addEventListener('close', () => stopPlayback())
  replay.oncancel = (e) => {
    e.preventDefault()
    leaveReplay()
  }
  replay.onkeydown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      jumpTo(stageIndex + (e.key === 'ArrowRight' ? 1 : -1))
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && replay.open) stopPlayback()
  })
}
