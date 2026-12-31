'use strict'
// Message times are in British Summer Time. The walk uses elapsed minutes.
const derbyEvents = [
  [
    '17:49',
    'Forty minutes to go',
    'Rob reckoned Chris would be in Derby in forty minutes. Chris was making his first visit. Getting him across the country by train would prove considerably easier than getting Rob down one bloody street.',
    0,
    'wait',
    'Rob scans the platform and checks his phone.',
  ],
  [
    '18:14',
    'The delay',
    'Chris let Rob know about the delay and sorted out a taxi. Within six minutes Rob wanted to know where Chris had got off and why. The back-seat driver hadn’t even got in the car.',
    0,
    'delay',
    'Chris checks his phone on the train. Rob scowls at his own.',
  ],
  [
    '18:44',
    'Chris arrives in Derby',
    'At 18:44 Rob announced there was no sign of Chris. By 18:52 they’d had their photograph taken together. Chris had been in Derby for a matter of minutes and was already the most useful man in the picture.',
    0,
    'photo',
    'Chris and Rob pose for a photograph at the station.',
  ],
  [
    'Before the walk',
    'Emily’s is shut',
    'Emily’s Steakhouse was shut. Friends had put up a fixed sum for both dinners. Rob kept pushing for a greasy döner chain. Every pound he could knock off Chris’s dinner was another pound in change.',
    1,
    'closed',
    'Chris checks his phone for another restaurant. Rob folds his arms outside the closed steakhouse.',
  ],
  [
    'Choosing a restaurant',
    'An English kebab',
    'Outside a Turkish restaurant, Rob made nasty remarks about Turkish people and announced he was boycotting them. His first choice for dinner had been a döner kebab. Thick as two short planks.',
    1,
    'turkish',
    'Chris suggests a Turkish restaurant. Rob raises a hand in protest and folds his arms.',
  ],
  [
    'Choosing a restaurant',
    'The one-star diner',
    'Rob insisted on checking the restaurant reviews online. A pity the waitress couldn’t look up her customers. She’d have known in advance which one was going to throw a strop over her tip.',
    1,
    'reviews',
    'Chris holds up a phone. Rob leans in to inspect the restaurant reviews.',
  ],
  [
    'The walk · 0 min',
    'One call should do it',
    'Chris found Bates at 121 and rang to check they had room. They did. Rob started huffing about the ten-minute walk. Even with dinner waiting at the other end, the idle sod only made it halfway.',
    1,
    'phone',
    'Chris rings ahead while Rob watches.',
  ],
  [
    'About 5 min',
    'The pavement tantrum',
    'Rob stopped dead in the street. He huffed, sighed and stamped his feet. Chris had already secured a table. Now he had to get a grown man down the road without the aid of a pushchair.',
    1,
    'stomp',
    'On a Derby pavement Rob stamps his feet with his arms folded. Chris waits beside him.',
  ],
  [
    'Still at 5 min',
    'The second call',
    'Rob got anxious and demanded a second call. With just five minutes to go, Chris sensibly declined. Rob wouldn’t budge until Chris rang to confirm they were on their way. At the time they were stationary.',
    1,
    'call',
    'Rob folds his arms and Chris gets back on the phone.',
  ],
  [
    'About 10 min',
    'A generous use of “we”',
    '“Hi, we are the people that called ahead.” Both waitresses laughed. Chris had handled the booking and got Rob moving again. It was generous of him to include the obstruction in “we”.',
    2,
    'welcome',
    'Chris greets the host at the restaurant while Rob hangs back.',
  ],
  [
    'Inside Bates at 121',
    'Border control at the bar',
    'Rob objected to calling it an English restaurant because the woman behind the bar was Spanish. She wasn’t even their waitress. God knows where the silly bastard thought he was eating when she went on her break.',
    3,
    'bar',
    'Rob points a thumb at the bar while Chris looks at the camera.',
  ],
  [
    '19:59',
    'Other people’s money',
    'Rob put his dinner to a vote. Anyone choosing chateaubriand was committing to make up the shortfall. Even before the food arrived he’d found a way to charge people for their opinions.',
    3,
    'menu',
    'Rob peers over the menu at Chris.',
  ],
  [
    '20:03',
    'The duck',
    'Four minutes later Rob announced he’d got the duck. Getting him to put his money where his mouth was had proved considerably harder than getting the duck in there.',
    3,
    'duck',
    'Rob beams over a plate of duck beside Chris and his steak.',
  ],
  [
    'During dinner',
    'Helping himself',
    'Rob helped himself to food from Chris’s plate. The precise point at which Chris’s food became absolutely none of Rob’s responsibility was the moment the bill arrived.',
    3,
    'plate',
    'Rob reaches across with his fork and takes food from Chris’s plate. Chris raises an eyebrow.',
  ],
  [
    'Throughout dinner',
    'Rob goes on Hinge',
    'Chris had travelled to Derby. Rob sat opposite him swiping on Hinge. Somewhere nearby a woman was wondering what it would be like to have dinner with Rob. Chris could have saved her the train fare.',
    3,
    'hinge',
    'Rob swipes on his phone. Chris gives the camera a knowing look.',
  ],
  [
    'At the table',
    'The bread bore',
    'Rob repeatedly suggested the bread was from Tesco. Chris explained that restaurants often buy it in. A remarkable fuss about the quality of the baking from a man who’d been lobbying for a chain kebab.',
    3,
    'loaf',
    'Rob inspects a slice of bread and brandishes it at Chris.',
  ],
  [
    '20:15',
    'The off-brand Coke',
    'Chris bought Rob a Coke. Rob complained that it was off-brand. His first instinct on being bought a drink was to explain how he might have been bought a better one.',
    3,
    'cola',
    'Rob drinks his Coke through a straw.',
  ],
  [
    '20:58',
    'An update on both feet',
    'Rob reported that his feet had got hot and he’d cooled them off in the restaurant. All evening Chris had struggled to compete with Rob’s phone for his attention. Now he was behind both feet.',
    3,
    'feet',
    'Two brown shoes fidget below the table.',
  ],
  [
    'The bill',
    'The disputed 137½p',
    'Rob wanted the bill itemised to avoid paying half of Chris’s £2.75 peas. The tight bastard could spot 137½p at forty paces. He somehow missed the entire Coke Chris had bought him.',
    4,
    'dinner',
    'Rob points at the peas. Chris rolls his eyes.',
  ],
  [
    'At the till',
    'Chris tips the waitress',
    'Chris left the waitress a tip out of his own pocket. Rob got angry. The tight bastard had reached the point where it hurt him to watch money come out of somebody else’s wallet.',
    4,
    'tip',
    'Chris leaves a tip on the tray. Rob points at it indignantly while Chris smiles.',
  ],
  [
    'Leaving the restaurant',
    'The seed oil diagnosis',
    'Rob left complaining of a headache, which he blamed on seed oils. Chris had spent the evening listening to Rob investigate a slice of bread and dispute half a portion of peas. How the hell did Rob end up with the headache?',
    5,
    'oils',
    'Rob puts a hand to his temple outside the restaurant. Chris looks on.',
  ],
  [
    '21:59',
    'Back at the hotel',
    'Rob was back at the hotel. Chris had arranged dinner and treated him to a drink. Rob’s great achievement of the evening was the successful defence of his personal fortune against half a ramekin of peas.',
    5,
    'hotel',
    'Rob yawns on the edge of the hotel bed.',
  ],
  [
    '11 July · 10:32',
    'A statement is due',
    'The following morning Rob announced that he’d make a statement about the dinner funds once he was settled in Manchester. The pompous sod had issued a statement about issuing a statement.',
    5,
    'promise',
    'Rob taps his phone with great solemnity.',
  ],
  [
    '11 July · 22:12',
    'An unsuitable recipient',
    'Eleven hours and forty minutes later, Rob declared the restaurant unworthy of the money. He’d keep it in PayPal for a better occasion or return it. Having let Chris pay his share, Rob had the cheek to complain about Chris.',
    5,
    'bursary',
    'Rob hugs his wallet, with a final glimpse of the bill and the Coke.',
  ],
  [
    '28 July · Poll result',
    'The worst dinner offence',
    'Swiping on Hinge won half the vote. Five people had taken an interest in Rob’s dating life and every last one of them thought he ought to put his phone down.',
    5,
    'ballot',
    'Ballot papers fall into a box as Rob looks up briefly from his phone.',
  ],
]
const dinnerVotes = [
  ['hinge', 'Swiping on Hinge all evening', 5],
  ['closed', 'Pushing for a greasy chain to short-change Chris', 2],
  ['dinner', 'Quibbling over the peas', 2],
  ['call', 'Insisting on a second call out of anxiety', 1],
  ['plate', 'Eating from Chris’s plate', 0],
  ['oils', 'Blaming a headache on seed oils', 0],
  ['cola', 'Complaining the Coke wasn’t genuine', 0],
  ['turkish', 'Rejecting a Turkish restaurant for being foreign', 0],
  ['stomp', 'Huffing over a ten-minute walk', 0],
  ['tip', 'Getting angry when Chris tipped the waitress', 0],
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
  $('#meal-bill').hidden = clip !== 'dinner'
  $('#meal-bill').open = clip === 'dinner' && !matchMedia('(max-width:750px) and (max-height:730px)').matches
  $('#dinner-votes').hidden = clip !== 'ballot'
  $('#dinner-votes').open = false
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
  const results = dinnerVotes.map(
    ([id, label, votes]) =>
      `<button data-offence="${id}"><span>${label}</span><b>${votes} ${votes === 1 ? 'vote' : 'votes'}</b></button>`,
  )
  $('#replay-body').innerHTML = `
    <div class="dinner-head"><div class="ref">10 July 2026</div><h2 id="replay-title">The Derby dinner</h2><a href="#museum" class="open-museum">${icon('museum-icon')}Museum</a></div>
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
        <details id="dinner-votes" hidden>
          <summary>All ten poll results</summary>
          <div role="group" aria-label="Jump to the scene">${results.join('')}</div>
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
  $('#dinner-votes').onclick = (event) => {
    const button = event.target.closest('[data-offence]')
    if (!button) return
    jumpTo(derbyEvents.findIndex((row) => row[4] === button.dataset.offence))
    replay.querySelector('[data-stop][aria-current="true"]').focus({ preventScroll: true })
  }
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
