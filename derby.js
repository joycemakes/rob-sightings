'use strict'
// Message times are in British Summer Time. The walk uses elapsed minutes.
const derbyEvents = [
  [
    '17:49',
    'Forty minutes to go',
    'Rob reckoned Chris would be in Derby in forty minutes. It was Chris’s first visit. The journey across the country would involve fewer negotiations than the last ten minutes on foot.',
    0,
    'wait',
    'Rob scans the platform and checks his phone.',
  ],
  [
    '18:14',
    'The delay',
    'Chris let Rob know about the delay and arranged a taxi. Within six minutes Rob wanted an account of where Chris had got off the train and why.',
    0,
    'delay',
    'Chris checks his phone on the train. Rob scowls at his own.',
  ],
  [
    '18:44',
    'Chris arrives in Derby',
    'At 18:44 Rob announced there was no sign of Chris. Eight minutes later he was standing next to Chris in a photograph.',
    0,
    'photo',
    'Chris and Rob pose for a photograph at the station.',
  ],
  [
    'Before the walk',
    'Emily’s is shut',
    'Friends had put up a fixed sum for a steak dinner for two. Emily’s Steakhouse was shut. Rob kept pressing for a döner chain, where rather more of the money would have survived the meal.',
    1,
    'closed',
    'Chris checks his phone for another restaurant. Rob folds his arms outside the closed steakhouse.',
  ],
  [
    'Choosing a restaurant',
    'The boycott',
    'Outside a Turkish restaurant, Rob made disparaging remarks about Turkish people and announced a boycott. His preferred destination throughout the discussion was a döner kebab chain.',
    1,
    'turkish',
    'Chris suggests a Turkish restaurant. Rob raises a hand in protest and folds his arms.',
  ],
  [
    'Choosing a restaurant',
    'Checking the reviews',
    'Rob insisted on checking the restaurant reviews online. The waitress had no such opportunity to check how her customers usually behaved at dinner.',
    1,
    'reviews',
    'Chris holds up a phone. Rob leans in to inspect the restaurant reviews.',
  ],
  [
    'The walk · 0 min',
    'One call should do it',
    'Chris rang Bates at 121 to check there was room for two. There was. Rob started huffing when faced with the distance to the restaurant. On foot, it was ten minutes.',
    1,
    'phone',
    'Chris rings ahead while Rob watches.',
  ],
  [
    'About 5 min',
    'Halfway to dinner',
    'Halfway there, Rob stopped in the street. He sighed and stamped his feet. Chris had already established that the restaurant was willing to have them. Getting Rob to take another step proved more difficult.',
    1,
    'stomp',
    'On a Derby pavement Rob stamps his feet with his arms folded. Chris waits beside him.',
  ],
  [
    'Still at 5 min',
    'The second call',
    'Rob got anxious and demanded a second call. With five minutes to go, Chris sensibly declined. Rob wouldn’t budge until Chris rang to confirm they were on their way. At the time they were stationary.',
    1,
    'call',
    'Rob folds his arms and Chris gets back on the phone.',
  ],
  [
    'About 10 min',
    '“We” called ahead',
    '“Hi, we are the people that called ahead.” Both waitresses laughed. Chris had made both calls. Rob’s contribution to the second was to stand in the street until it happened.',
    2,
    'welcome',
    'Chris greets the host at the restaurant while Rob hangs back.',
  ],
  [
    'Inside Bates at 121',
    'A change of nationality',
    'Rob objected to calling Bates at 121 an English restaurant because the woman behind the bar was Spanish. She wasn’t serving their table. By that reckoning the restaurant could change nationality between shifts.',
    3,
    'bar',
    'Rob points a thumb at the bar while Chris looks at the camera.',
  ],
  [
    '19:59',
    'Other people’s money',
    'Rob invited people to vote on his dinner. He attached a condition to the chateaubriand. Anyone voting for it was agreeing to pay the difference.',
    3,
    'menu',
    'Rob peers over the menu at Chris.',
  ],
  [
    '20:03',
    'The duck',
    'Four minutes after inviting everyone to choose his dinner, Rob announced the result. “I got the duck.”',
    3,
    'duck',
    'Rob beams over a plate of duck beside Chris and his steak.',
  ],
  [
    'During dinner',
    'Helping himself',
    'Rob reached across and helped himself to food from Chris’s plate. Which food belonged to which diner would become a matter of considerable importance to him when the bill arrived.',
    3,
    'plate',
    'Rob reaches across with his fork and takes food from Chris’s plate. Chris raises an eyebrow.',
  ],
  [
    'Throughout dinner',
    'Rob goes on Hinge',
    'Chris had travelled to Derby to spend the evening with Rob. Rob spent it swiping on Hinge. Anyone considering dinner with him could have asked Chris how it was going.',
    3,
    'hinge',
    'Rob swipes on his phone. Chris gives the camera a knowing look.',
  ],
  [
    'At the table',
    'The origin of the bread',
    'Rob repeatedly suggested the bread had come from Tesco. Chris explained that restaurants often buy it in. On the walk over, Rob had been quite happy with the catering at a kebab chain.',
    3,
    'loaf',
    'Rob inspects a slice of bread and brandishes it at Chris.',
  ],
  [
    '20:15',
    'The off-brand Coke',
    'Chris bought Rob a Coke. Rob complained that it wasn’t genuine Coca-Cola. Having accepted the drink, he took the opportunity to explain how Chris might have bought him a better one.',
    3,
    'cola',
    'Rob drinks his Coke through a straw.',
  ],
  [
    '20:58',
    'An update on both feet',
    'Rob sent an update from the restaurant. “Feet got a bit hot, so cooled them off in the restaurant.” Both feet had now received his personal attention. Chris was still competing with Hinge.',
    3,
    'feet',
    'Two brown shoes fidget below the table.',
  ],
  [
    'The bill',
    'The disputed 137½p',
    'Rob asked for an itemised bill to avoid paying half the £2.75 for Chris’s peas. At stake was 137½p. Chris paid the full £2.75 for the peas and picked up the cost of Rob’s drink as well.',
    4,
    'dinner',
    'Rob points at the peas. Chris rolls his eyes.',
  ],
  [
    'At the till',
    'Chris tips the waitress',
    'Chris left the waitress a tip out of his own pocket. Rob got angry. His interest in controlling the cost of dinner extended to money that belonged entirely to Chris.',
    4,
    'tip',
    'Chris leaves a tip on the tray. Rob points at it indignantly while Chris smiles.',
  ],
  [
    'Leaving the restaurant',
    'The seed oil diagnosis',
    'On the way out, Rob blamed a headache on seed oils. Chris had listened to the argument about the bread and sat through the dispute over 137½p. The headache was Rob’s.',
    5,
    'oils',
    'Rob puts a hand to his temple outside the restaurant. Chris looks on.',
  ],
  [
    '21:59',
    'Back at the hotel',
    'By 21:59 Rob was back at the hotel. Chris had arranged the table, paid his share and bought Rob a drink. The money friends had put up for both dinners was still in Rob’s PayPal account.',
    5,
    'hotel',
    'Rob yawns on the edge of the hotel bed.',
  ],
  [
    '11 July · 10:32',
    'A statement is due',
    'The following morning Rob issued a statement about the dinner funds. It gave notice of a further statement, to be made once he was settled in Manchester.',
    5,
    'promise',
    'Rob taps his phone with great solemnity.',
  ],
  [
    '11 July · 22:12',
    'A decision on the money',
    'Eleven hours and forty minutes later, Rob declared the restaurant unworthy of the money. He’d keep it in PayPal or send it back. He also had a complaint about Chris, who’d paid his own way and bought Rob a drink.',
    5,
    'bursary',
    'Rob hugs his wallet, with a final glimpse of the bill and the Coke.',
  ],
  [
    '28 July · Poll result',
    'The worst dinner offence',
    'Swiping on Hinge took five of the ten votes. The kebab chain and the peas took two each. One went to the second phone call. Rob had finally got five people interested in his dating life.',
    5,
    'ballot',
    'Ballot papers fall into a box as Rob looks up briefly from his phone.',
  ],
]
const dinnerVotes = [
  ['hinge', 'Swiping on Hinge all evening', 5],
  ['closed', 'Pressing Chris to settle for a cheaper chain', 2],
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
