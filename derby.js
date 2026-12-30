'use strict'
// A clock time is a message time in British Summer Time. The walk uses elapsed minutes.
const derbyEvents = [
  [
    '17:49',
    'Forty minutes to go',
    'Rob reckoned Chris would be in Derby in forty minutes. A minute later Chris confirmed he’d boarded a train. He’d never been to Derby before.',
    0,
  ],
  [
    '18:14',
    'The connection fails',
    'Chris reported a delay and said he’d need a taxi. Rob was already by Derby station. Within six minutes he wanted to know where Chris had got off and why.',
    0,
  ],
  [
    '18:44',
    'Where is Chris?',
    'Rob announced there was no sign of Chris. By 18:52 the discussion had moved on to whether Chris had stood on tiptoe for their photograph.',
    0,
  ],
  [
    'The walk · 0 min',
    'The first call',
    'Rob had been making a case for a kebab chain. Chris preferred a restaurant. He rang ahead to check it had space. It did. The walk was about ten minutes.',
    1,
  ],
  [
    'About 5 min',
    'The standstill',
    'Halfway there, Rob wanted Chris to call again to confirm they were still coming. Chris refused. Rob stopped walking. Five minutes from a restaurant with a perfectly good table, Chris rang it again.',
    1,
  ],
  [
    'About 10 min',
    'The reception',
    '“Hi, we are the people that called ahead.” Both waitresses laughed at Chris. Between them the two men had made two calls. Chris had made both of them.',
    2,
  ],
  [
    '19:59',
    'A condition of voting',
    'Rob invited the group to choose from the menu. Anyone backing the chateaubriand would also have to agree to cover the shortfall.',
    3,
  ],
  [
    '20:03',
    'The duck',
    'Four minutes later Rob announced that he’d got the duck. There was no chateaubriand. The funding condition had outlived the dish.',
    3,
  ],
  [
    'At the table',
    'The bread inquiry',
    'Rob repeatedly suggested the bread had come from Tesco. Chris pointed out that restaurants often buy bread in. The proposed alternative for dinner had been a kebab chain.',
    3,
  ],
  [
    '20:15',
    'The Coca-Cola',
    'Chris announced he was having a Coca-Cola. In the subsequent accounting it emerged that he’d also paid for Rob’s.',
    3,
  ],
  [
    '20:58',
    'Temperature control',
    'Rob reported that his feet had got a bit hot and he’d cooled them off in the restaurant.',
    3,
  ],
  [
    'The bill',
    'The disputed 137½p',
    'Rob wanted the bill itemised so that he wouldn’t pay half of Chris’s minted peas. Chris paid for the whole portion. He didn’t even like them.',
    4,
  ],
  [
    '21:59',
    'Back at the hotel',
    'Rob reported that he’d reached his hotel. The question of the money put aside for the dinner would occupy the following day.',
    5,
  ],
  [
    '11 July · 10:32',
    'A statement is promised',
    'Rob announced that he would make a statement about the dinner funds once he was settled in Manchester.',
    5,
  ],
  [
    '11 July · 22:12',
    'The decision',
    'Rob judged the restaurant unworthy of the dinner bursary. He said the money would stay in PayPal pending a more suitable occasion and he’d send it back if none arose.',
    5,
  ],
]
let stageIndex = 0,
  timer = 0
function plan() {
  const table = (x, y) =>
    svgGroup(
      x,
      y,
      '<rect x="-24" y="-49" width="48" height="98" rx="8" fill="#c8694e"/><rect x="-46" y="-35" width="92" height="70" rx="8" fill="#fff3cd"/><circle cx="-24" r="13" fill="white"/><circle cx="24" r="13" fill="white"/><path d="M-25-20h20m10 40h20" stroke="#b37c54"/>',
    )
  const plant = (x, y) =>
    svgGroup(
      x,
      y,
      '<circle r="17" fill="#bb5e36"/>' +
        [0, 90, 180, 270]
          .map((a) => '<path transform="rotate(' + a + ')" fill="#5caa5a" d="M0 0Q-16-9 2-23Q13-6 0 0Z"/>')
          .join(''),
    )
  const spots = [
    [46, 178],
    [147, 178],
    [253, 214],
    [385, 151],
    [491, 255],
    [519, 64],
  ]
  const labels = ['Station', 'Walk', 'Entrance', 'Our table', 'Till', 'Afterwards']
  return (
    '<div class="plan"><svg viewBox="0 0 580 330" role="img" aria-label="Illustrated plan from the station to the restaurant with reception, tables and till" stroke="#754733" stroke-width="2.4" stroke-linejoin="round"><defs><pattern id="boards" width="56" height="30" patternUnits="userSpaceOnUse"><rect width="56" height="30" fill="#f3c586" stroke="none"/><path d="M0 1H56M0 16H56M12 1V16M39 16V31" stroke="#e7ae6b" stroke-width="1.5"/></pattern></defs>' +
    '<rect width="580" height="330" fill="#d3eddd" stroke="none"/><path fill="#f9f2d9" stroke="#a9cdb7" d="M0 114H222V243H0Z"/><path stroke="#fff" stroke-dasharray="14 12" d="M0 206H240"/>' +
    '<rect x="202" y="13" width="362" height="301" rx="13" fill="url(#boards)" stroke-width="7"/>' +
    '<path fill="#f9f2d9" stroke="none" d="M196 126h22v103h-22z"/><path d="M209 126h58a58 58 0 0 1-58 58" stroke="#976c4c" stroke-dasharray="6 4" fill="none"/><path d="M207 126h60" stroke-width="6"/>' +
    '<rect x="8" y="44" width="159" height="57" rx="9" fill="#89b2cd" stroke="#284569"/><path d="M10 80h154v15H10Z" fill="#2065ac"/><path d="M16 59h141" stroke="#fff" stroke-width="14" stroke-dasharray="21 8"/><path d="M7 103H165" stroke-width="5"/>' +
    '<rect x="480" y="28" width="71" height="158" rx="8" fill="#aacedd"/><path stroke="white" d="M490 93h52M490 104h52M490 115h52"/>' +
    '<rect x="441" y="236" width="99" height="62" rx="8" fill="#9c5e40"/><path d="M448 239v54" stroke="#c38755" stroke-width="6"/>' +
    table(280, 74) +
    table(389, 74) +
    table(372, 251) +
    plant(535, 211) +
    plant(229, 286) +
    plant(176, 264) +
    plant(42, 280) +
    '<rect x="321" y="121" width="127" height="67" rx="10" fill="#fff7de"/><rect x="294" y="136" width="22" height="37" rx="5" fill="#c9553c"/><rect x="451" y="136" width="22" height="37" rx="5" fill="#c9553c"/>' +
    '<circle cx="345" cy="155" r="18" fill="white"/><circle cx="425" cy="155" r="18" fill="white"/><path d="M310 123v66m150-66v66" stroke="#763854" stroke-width="4"/>' +
    '<path d="M46 178H147Q192 178 253 214L385 151L491 255Q556 255 519 64" fill="none" stroke="#2158a5" stroke-dasharray="4 7" stroke-width="3.6" stroke-linecap="round"/></svg>' +
    spots
      .map(
        ([x, y], i) =>
          '<button data-zone="' +
          i +
          '" style="left:' +
          (100 * x) / 580 +
          '%;top:' +
          (100 * y) / 330 +
          '%"><b>' +
          (i + 1) +
          '</b><span>' +
          labels[i] +
          '</span></button>',
      )
      .join('') +
    '</div>'
  )
}
function stopPlayback() {
  clearInterval(timer)
  timer = 0
  if ($('#run-replay'))
    $('#run-replay').textContent = stageIndex === derbyEvents.length - 1 ? 'Replay' : 'Play'
}
function displayEvent(index) {
  stageIndex = Math.max(0, Math.min(derbyEvents.length - 1, index))
  const [when, what, details, zone] = derbyEvents[stageIndex]
  const event = $('#event')
  const bill = zone === 4
  event.innerHTML = '<div class="when">' + when + '</div><h3>' + what + '</h3><p>' + details + '</p>'
  $('#meal-bill').hidden = !bill
  $('#meal-bill').open = bill
  $('#earlier').disabled = !stageIndex
  $('#later').disabled = stageIndex === derbyEvents.length - 1
  $('#progression').textContent = stageIndex + 1 + ' / ' + derbyEvents.length
  replay
    .querySelectorAll('[data-zone]')
    .forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === zone)))
  replay.querySelectorAll('[data-stop]').forEach((btn, i) => {
    btn.setAttribute('aria-current', String(i === stageIndex))
    btn.classList.toggle('read', i < stageIndex)
  })
  if (!timer || $('#later').disabled) stopPlayback()
  if (!reducedMotion.matches)
    event.animate(
      [
        { opacity: 0.55, transform: 'translateY(4px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 220 },
    )
  const body = $('.replay-scroll')
  if (!timer) body.scrollTop = 0
}
function startReplay() {
  stageIndex = 0
  $('#replay-body').innerHTML =
    '<div class="dinner-head"><div class="ref">10 July 2026</div><h2 id="replay-title">The Derby dinner</h2></div>' +
    '<div class="replay-scroll"><div class="plan-col">' +
    plan() +
    '<p class="plan-note">Sketch plan · Select a stop to jump there</p></div>' +
    '<div class="scene-text"><div id="event" aria-live="polite"></div><details id="meal-bill"><summary>Minted peas · £2.75</summary><dl class="facts"><div><dt>Half each</dt><dd>137½p</dd></div><div><dt>Chris paid</dt><dd>£2.75</dd></div><div><dt>Rob paid</dt><dd>£0.00</dd></div></dl></details></div></div>' +
    '<div class="replay-foot"><div class="track" role="group" aria-label="Dinner timeline">' +
    derbyEvents
      .map(
        ([when, what], i) =>
          '<button data-stop="' +
          i +
          '" title="' +
          when +
          ' · ' +
          what +
          '" aria-label="' +
          when +
          ', ' +
          what +
          '"></button>',
      )
      .join('') +
    '</div>' +
    '<div class="replay-buttons"><button id="earlier" class="square direction" aria-label="Previous event">' +
    icon('arrow') +
    '</button><button id="run-replay" class="primary">Play</button><span id="progression"></span><button id="later" class="square direction" aria-label="Next event">' +
    icon('arrow') +
    '</button></div><small>Message times in BST · Walking times are approximate</small></div>'
  $('#earlier').onclick = () => displayEvent(stageIndex - 1)
  $('#later').onclick = () => displayEvent(stageIndex + 1)
  $('#run-replay').onclick = () => {
    if (timer) return stopPlayback()
    if (stageIndex === derbyEvents.length - 1) displayEvent(0)
    $('#run-replay').textContent = 'Pause'
    timer = setInterval(() => displayEvent(stageIndex + 1), 6500)
  }
  replay.querySelectorAll('[data-stop]').forEach(
    (btn, i) =>
      (btn.onclick = () => {
        stopPlayback()
        displayEvent(i)
      }),
  )
  replay.querySelectorAll('[data-zone]').forEach(
    (btn, i) =>
      (btn.onclick = () => {
        stopPlayback()
        displayEvent(derbyEvents.findIndex((row) => row[3] === i))
      }),
  )
  replay.showModal()
  displayEvent(0)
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
  })
  $('#replay .exit').onclick = leaveReplay
  replay.addEventListener('close', stopPlayback)
  replay.oncancel = (e) => {
    e.preventDefault()
    leaveReplay()
  }
  replay.onkeydown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      stopPlayback()
      displayEvent(stageIndex + (e.key === 'ArrowRight' ? 1 : -1))
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopPlayback()
  })
}
