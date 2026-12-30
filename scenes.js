'use strict'
// Artwork uses local pivots at the ankle, shoulder and elbow.
const cloth = '#2155d2',
  shadowBlue = '#103b9e',
  peach = '#ffc28d',
  lineColour = '#192340'
const svgGroup = (x, y, body, scale = 1) =>
  '<g transform="translate(' + x + ' ' + y + ') scale(' + scale + ')">' + body + '</g>'
function head(mood = 'smile', child = false) {
  const mouth = {
    smile: 'M12 28q19 12 38-3q-11 30-38 3Z',
    worry: 'M18 34q13-12 26-3q4 9-10 7Z',
    annoyed: 'M10 37q18-16 37-5',
    sip: 'M26 30q12 5 18-2',
    sleep: 'M20 38a10 8 0 1 0 20-3a10 8 0 1 0-20 3',
  }[mood]
  const rest = mood === 'sleep'
  const beard = Array.from({ length: 15 }, (_, i) => {
    const t = i / 14
    return 'M' + (-48 + t * 114) + ' ' + (32 + 27 * Math.sin(t * Math.PI)) + 'l-1 5'
  }).join('')
  return (
    '<path fill="#ea9468" d="M-33 35h65v58h-65z"/>' +
    '<path fill="#ffc08b" d="M-64 13Q-89-68-16-76Q50-88 61-32L73 1C119 71-19 109-57 38C-87 48-99 5-76 4Z"/>' +
    '<path fill="#f49770" stroke="none" d="M-78 17q9-8 17 10q-12-3-10 7q-10-2-7-17M-56 21q44 61 124 19q-55 69-124-19"/>' +
    (child ? '' : '<path stroke="#ae5d44" stroke-width="2" d="' + beard + '"/>') +
    '<path fill="#482832" d="M-59 18L-75 0l-12 6 9-22-11-1 13-14-15-2 19-11q-12-7-10-15l23 1-5-20 26 10 5-22 12 15q16-22 41-22L8-82q39-11 60 12L52-68q25 16 25 33L49-50Q24-46 1-56l10 13q-32-4-46-13Q-62-35-59 18Z"/>' +
    '<path fill="#855147" stroke="none" d="M-67-36q10-29 39-33l-4-9 11 10 20-15-8 12q32-10 45 4q-41-5-59 6l-15-2Z"/>' +
    (rest
      ? '<path fill="none" d="M-24-6q9 12 20 1m37-1q10 9 18-4"/>'
      : '<g class="blink"><ellipse cx="-9" cy="-4" rx="6" ry="10" fill="#18223c"/><ellipse cx="41" cy="-7" rx="5" ry="9" fill="#18223c"/><path stroke="white" stroke-width="3" d="M-8-8h.1M42-11h.1"/></g>') +
    '<g ' +
    (mood === 'worry' ? 'transform="rotate(-10 -28 -30)"' : '') +
    '><path stroke-width="9" d="M-30-28q11-7 28 1" fill="none"/></g><path d="M32-27q12-8 22-6" stroke-width="8" fill="none"/>' +
    '<path fill="#ffa176" stroke-width="3" d="M21-6q24 14-3 20"/><path stroke="#fc755a" stroke-width="4" d="M-38 9l-3 7m11-7-3 7m11-6-3 6M58 5l-1 6m7-6-1 6"/>' +
    '<path fill="' +
    (mood === 'annoyed' || mood === 'sip' ? 'none' : '#842d40') +
    '" d="' +
    mouth +
    '"/>'
  )
}
function sleeve(d, fill = cloth, w = 43) {
  return (
    '<path d="' +
    d +
    '" stroke-width="' +
    (w + 8) +
    '" fill="none"/><path d="' +
    d +
    '" stroke="' +
    fill +
    '" stroke-width="' +
    w +
    '" fill="none"/>'
  )
}
function hand(x, y) {
  return svgGroup(
    x,
    y,
    '<path fill="#ffbb84" d="M-17 1Q-25-9-14-15L0-22q11-3 11 6 13 3 10 15Q27 5 17 11Q16 23 0 19Q-10 19-17 1Z"/><path d="M7-8l10-4M10 2l10-3M7 12l10-2" stroke="#bd624d" stroke-width="2"/>',
  )
}
function body(sleep = false) {
  return (
    '<path fill="#1742af" d="M-40 56Q-109 63-120 146L-109 239Q-49 285 125 239Q144 222 91 102Q70 56 36 57Z"/>' +
    '<path fill="#2862e6" d="M-53 90Q-81 136-60 150Q20 86 88 131L80 90Q22 48-53 90" stroke="none"/>' +
    '<path fill="#0e3490" d="M-60 64Q-30 108 54 81L45 60Z"/>' +
    '<g class="' +
    (sleep ? 'breath' : '') +
    '"><path fill="#205be0" d="M-89 192Q-60 114 50 123Q140 126 144 212Q140 264-83 245" stroke-width="4"/>' +
    '<path fill="#1741ad" stroke="none" d="M-80 192Q-57 243 138 209Q128 262-78 242Z"/>' +
    '<path fill="none" stroke="#417ff1" stroke-width="8" d="M-35 152q51-31 108-14"/></g>'
  )
}
function walking(child = false, receipt = false) {
  const legs = [-1, 1]
    .map((s, i) =>
      svgGroup(
        11 * s,
        118,
        '<g class="stride foot' +
          i +
          '"><path fill="#26375f" d="M-12-8L-9 32H9L14-8Z"/><path fill="' +
          (child ? '#f9f7e3' : '#543441') +
          '" d="M-10 28Q20 26 20 41H-10Z"/><path stroke="white" stroke-width="2" d="M-6 37H15"/></g>',
      ),
    )
    .join('')
  return (
    '<g stroke="' +
    lineColour +
    '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">' +
    legs +
    '<g class="gait">' +
    sleeve('M23 73L40 103', shadowBlue, 14) +
    handSmall(41, 110) +
    '<path fill="#2459d9" d="M-22 59Q-39 70-34 118Q-20 137 39 123Q61 99 26 60Z"/>' +
    '<path fill="#123d9b" stroke="none" d="M-30 82Q-11 121 43 109L38 121Q-13 133-31 117Z"/>' +
    svgGroup(0, 34, head(child ? 'worry' : 'smile', child), 0.49) +
    (child
      ? sleeve('M-21 78l-7 12-10 10', cloth, 16) + handSmall(-38, 100)
      : '<g class="swing">' +
        sleeve('M-21 78l2 21 18 5', cloth, 16) +
        (receipt
          ? '<g transform="rotate(-9)"><path fill="white" d="M-20 85h23v42l-6-4-6 4-5-3-6 3Z"/><path stroke-width="2" d="M-15 92h12m-12 6h12m-12 6h5"/></g>'
          : '') +
        handSmall(1, 105) +
        '</g>') +
    '</g></g>'
  )
}
function handSmall(x, y) {
  return svgGroup(x, y, '<ellipse fill="' + peach + '" rx="9" ry="8"/>')
}
function mountWalker(node, place) {
  const clip = document.createElement('div')
  const derby = place === 'Derby'
  clip.className =
    'walker town-' +
    place +
    ' ' +
    (['Heathrow', 'Woking'].includes(place) ? 'west ' : '') +
    (derby ? 'on-bill' : '')
  clip.setAttribute('aria-hidden', 'true')
  clip.innerHTML =
    (derby
      ? '<svg class="cafe-door" viewBox="0 0 72 82" fill="#ffc05b" stroke="#412935" stroke-linejoin="round" stroke-width="3"><path d="M6 78V18H66V78Z"/><path fill="#704234" d="M20 78V35H51V78"/><path fill="#f24d50" d="M9 6H63L70 24Q66 33 56 26Q50 32 43 26Q36 32 29 26Q22 32 16 26Q8 32 2 24Z"/><path fill="white" d="M21 7H31L29 26Q22 32 16 26ZM41 7H51L56 26Q50 32 43 26Z"/></svg>'
      : '') +
    '<svg class="rambler" viewBox="-57 -18 127 188"><ellipse fill="#355b4b" opacity=".27" cx="0" cy="160" rx="50" ry="8"/>' +
    walking(place === 'Heathrow', derby) +
    '</svg>'
  node.append(clip)
}
function cabin() {
  return (
    '<rect width="600" height="400" fill="#ecdfd4"/><path stroke="#baaeaf" d="M0 56H600M340 56V400"/>' +
    '<rect x="398" y="76" width="174" height="249" rx="76" fill="#fff" stroke="#a1949b" stroke-width="9"/>' +
    '<rect x="410" y="89" width="150" height="224" rx="68" fill="#ffb677"/><circle cx="494" cy="208" r="37" fill="#ffed99" stroke="none"/>' +
    '<clipPath id="window-mask"><rect x="410" y="89" width="150" height="224" rx="68"/></clipPath><g clip-path="url(#window-mask)"><g class="drift"><path fill="white" stroke="none" d="M330 326V250q44-38 68 0q44-93 97-14 24-28 41-4 37-68 89-17V326Z"/></g></g>' +
    '<rect x="22" y="39" width="301" height="380" rx="68" fill="#514a99"/><path d="M35 230Q76 146 296 148" fill="none" stroke="#9999d5"/>' +
    '<path d="M195 354Q388 310 435 388V435H167Z" fill="#243465"/>' +
    svgGroup(
      210,
      142,
      '<g transform="rotate(-13)">' +
        body(true) +
        sleeve('M-75 114Q-145 165-107 242') +
        hand(-106, 244) +
        sleeve('M75 110Q166 139 161 223') +
        hand(161, 225) +
        '<path d="M-60 94Q-109 70-68 23L72 25Q101 68 64 91Q26 110-60 94Z" fill="#ffcc4b"/>' +
        '<g class="nod">' +
        head('sleep') +
        '</g><path fill="#415570" d="M-86 193L140 222L134 248L-97 215Z"/><rect x="34" y="205" width="41" height="33" rx="6" fill="#dddde8"/></g>',
    ) +
    '<g fill="#fff" stroke="#3156aa" stroke-width="2" class="snore"><path d="M290 78h21l-11 17h14v6h-24l11-17h-11Z"/><path d="M322 29h36l-19 29h21v10h-39l19-29h-18Z"/></g>'
  )
}
function terminal() {
  const windows = Array.from(
    { length: 8 },
    (_, i) => '<rect x="' + (480 + i * 43) + '" y="129" rx="12" width="21" height="34" fill="#4271b0"/>',
  ).join('')
  return (
    '<rect fill="#8bdcff" width="600" height="400"/><path fill="white" stroke="none" d="M0 133v-30q13-39 55-25 25-59 95 9 36-10 62 46Z"/>' +
    '<path fill="#c5cbd5" d="M0 267H600V400H0Z"/><path fill="#a9afbe" d="M-10 350H600V400H-10Z"/><path stroke="#ffe38b" stroke-width="8" d="M0 384H600"/>' +
    '<path d="M296 339Q224 264 249 153Q264 59 409 29Q478 14 628 14V337Z" fill="#f4f9ff"/>' +
    '<path fill="#1b5ec4" d="M243 206L620 206V274H248Z"/>' +
    windows +
    '<rect x="306" y="65" width="152" height="265" rx="32" fill="#c8d6e8"/><rect x="314" y="76" width="136" height="246" rx="29" fill="#243961"/>' +
    '<path fill="#f9b52e" d="M0 321H468V347H0Z"/>' +
    '<path stroke="#e7f5ff" stroke-width="7" d="M-10 174H305M29 173V318M174 173V318M304 173V318"/>' +
    '<path d="M1 256H300M4 270H300" stroke-width="5" stroke="#8293a7"/><path d="M460 256h158" stroke="#6995e0"/><path d="M480 287h130" stroke="#d7dded" stroke-width="12"/>' +
    '<clipPath id="gate-mask"><rect x="0" y="0" width="447" height="331"/></clipPath>' +
    '<g clip-path="url(#gate-mask)"><g class="board"><ellipse cx="117" cy="322" rx="71" ry="6" fill="#283552" opacity=".2" stroke="none"/>' +
    '<path d="M42 266L67 246" stroke-width="7"/>' +
    svgGroup(114, 122, walking(true), 1.24) +
    '<g transform="translate(38 290) rotate(10)"><rect x="-30" y="-39" width="56" height="67" fill="#f65844" rx="10"/><path d="M-15-25V15M3-25V15" stroke="#c23c37"/><circle cy="29" cx="-16" r="5"/><circle cy="29" cx="15" r="5"/></g>' +
    '<g class="worry" stroke="#4560a0" fill="none"><path d="M158 114l13-15m-7 26 19-4m-30-14 3-19"/></g></g></g>' +
    '<g class="hatch"><rect x="311" y="72" width="144" height="253" fill="#ebf7ff" rx="27"/><rect x="349" y="121" width="66" height="79" fill="#264773" rx="26"/><path d="M335 270h39" stroke-width="9"/></g>'
  )
}
function room(dinner) {
  const wood = dinner ? '#863d34' : '#bb6c38'
  const shelves = Array.from({ length: 9 }, (_, i) =>
    svgGroup(
      410 + (i % 3) * 62,
      111 + Math.floor(i / 3) * 52,
      '<rect x="-13" y="-17" width="25" height="28" fill="' +
        ['#84b1d5', '#eef0d1', '#ed8360'][i % 3] +
        '" rx="6"/><path stroke-width="6" stroke="' +
        wood +
        '" d="M-28 13H30"/>',
    ),
  ).join('')
  return (
    '<rect fill="' +
    (dinner ? '#edb86d' : '#ffdea3') +
    '" width="600" height="400"/>' +
    '<rect x="16" y="12" width="328" height="235" fill="' +
    (dinner ? '#385478' : '#76d3ed') +
    '" stroke="#f7f0db" stroke-width="12" />' +
    '<path fill="#8ebf67" stroke="none" d="M24 225V110q36-43 65 8q36-79 66-18t62 3q31-34 77 9V237H24"/>' +
    '<path stroke="white" stroke-width="8" d="M19 88H337M172 17V242"/>' +
    (dinner
      ? '<path fill="#9d3440" d="M0 0H94Q87 76 28 133L65 240H0ZM245 0H377V252H289L329 125Q271 92 245 0Z"/>'
      : '') +
    '<rect x="374" y="39" width="223" height="235" rx="11" fill="' +
    (dinner ? '#463b42' : '#b98256') +
    '"/>' +
    shelves +
    '<path d="M-5 227H605V400H-5Z" fill="' +
    wood +
    '"/><path fill="#ffc757" d="M529-10V32Q569 33 572 69H486Q486 38 529 32Z"/><path d="M499 70q30 32 59 0Z" fill="#fff6b3"/>'
  )
}
function table() {
  return '<path d="M-3 313H603V409H-3Z" fill="#d18645"/><path d="M0 323H600M0 358H600M0 391H600" stroke="#f7b767" stroke-width="4"/>'
}
function cup() {
  return '<path fill="none" stroke="white" stroke-width="10" d="M-7-5q26-3 15 16l-17 4"/><path fill="white" d="M-64-12Q-64 27-36 27Q-9 27-9-12Z"/><ellipse fill="#9b512b" cx="-36" cy="-12" rx="28" ry="6"/><path fill="none" stroke="#ffe7a7" d="M-51-13q11 7 24 1"/>'
}
function espresso() {
  return (
    room(false) +
    svgGroup(220, 132, body() + '<g class="sip-head">' + head('sip') + '</g>') +
    sleeve('M131 229Q57 304 155 325') +
    table() +
    hand(159, 326) +
    '<ellipse fill="#ffffee" cx="436" cy="348" rx="71" ry="16"/>' +
    svgGroup(498, 330, cup(), 0.93) +
    sleeve('M299 231Q331 221 362 280', shadowBlue, 47) +
    '<g class="raise">' +
    sleeve('M362 280l99-36', cloth, 42) +
    '<g class="level" transform-origin="461 244">' +
    svgGroup(461, 244, cup() + hand(7, 5)) +
    '</g></g>' +
    '<path d="M26 355L153 344L184 385L37 398Z" fill="#237e70"/><path fill="#ffedd8" d="M28 343L146 333L175 374L37 383Z"/><path fill="none" stroke-width="2" d="M97 378l-26-38M44 357l28-4m-22 12 23-3m13-10 45-4m-36 13 45-4"/>'
  )
}
function chris() {
  return (
    '<path fill="#fffaf0" d="M-110 210Q-117 65-25 57L26 57Q103 73 110 210Z"/>' +
    '<path stroke="#719bd6" fill="none" stroke-width="3" d="M-83 112v97m16-122v120m17-130v134m18-140v142m21-113v114M13 110v100m19-135v130m17-116v120m17-98v100"/>' +
    '<path fill="white" d="M-34 54l-9 43 26-11 27 19 19-22 20 9-14-39"/>' +
    '<g class="patient"><path fill="#ffcb9e" d="M-65-17Q-48-80 9-61Q55-60 64-23L62 33Q60 82 28 84Q-31 78-48 29Q-83 31-65-17Z"/>' +
    '<path fill="#6a3e31" d="M-58 7L-73-21Q-95-52-60-63Q-65-86-33-83Q-13-106 12-86Q41-98 47-78Q74-76 69-48Q85-20 58-16L45-46Q18-27-8-46Q-41-23-48-32L-53 8Z"/>' +
    '<path stroke="#a26641" d="M-62-48q-3-18 21-15m17-1q13-14 29-1m13 1q29-10 32 4" fill="none"/>' +
    '<path d="M-21-18l23 6M34-12l19-8" stroke-width="7"/><g class="look"><path d="M-3 0v9m48-11v8" stroke-width="9"/></g>' +
    '<path fill="none" d="M19-4l10 24-14 2M10 47q15-12 30-3"/></g>'
  )
}
function supper() {
  const peas = Array.from(
    { length: 21 },
    (_, i) =>
      '<circle fill="' +
      (i % 2 ? '#87c548' : '#aad845') +
      '" r="8" cx="' +
      (286 + (i % 7) * 14 + Math.floor(i / 7) * 4) +
      '" cy="' +
      (351 - Math.floor(i / 7) * 12) +
      '" stroke-width="2"/>',
  ).join('')
  return (
    room(true) +
    svgGroup(140, 128, chris()) +
    svgGroup(422, 124, body() + head('annoyed'), 0.93) +
    table() +
    '<ellipse fill="#fff8e4" cx="144" cy="364" rx="96" ry="22"/><ellipse fill="#cfeddc" cx="330" cy="357" rx="85" ry="26"/>' +
    peas +
    '<g class="bill"><path fill="#fff" d="M477 133L571 148L544 306L530 294L519 302L505 291L490 298L477 285L455 295Z"/><path d="M490 159l57 9m-61 9 29 5m-31 13 58 9m-61 9 21 3m-23 16 57 8m-60 9 41 5" stroke-width="3"/>' +
    sleeve('M528 242L553 300L568 243') +
    hand(563, 223) +
    '</g>' +
    sleeve('M350 218Q288 228 306 275') +
    '<g class="jab"><path d="M287 271Q285 246 309 252Q335 255 328 279L337 310Q336 323 324 319L309 294Q289 302 287 271Z" fill="#ffbf85"/></g>' +
    sleeve('M197 245L235 325L172 325', '#e4f1fa', 35) +
    hand(162, 326) +
    sleeve('M70 241L44 304', '#e4f1fa', 38) +
    '<g class="fork">' +
    sleeve('M44 307L74 245', '#e4f1fa', 36) +
    '<path fill="none" stroke="#334c68" stroke-width="6" d="M79 265V182M69 152v27q11 13 21 0v-27M79 152v27"/>' +
    hand(75, 237) +
    '</g>' +
    '<g class="temper" fill="none" stroke="#e24539" stroke-width="7"><path d="M204 30q-2 15 13 17M229 20q0 16-12 17M206 68q2-15 16-13M230 55q10 0 10 13"/></g>'
  )
}
const animations = { heathrow: terminal, network: espresso, flight: cabin, dinner: supper }
function sceneFor(id) {
  const scene = animations[id]
  if (!scene) return ''
  const description = {
    heathrow: 'Young Rob walks nervously onto his flight.',
    network: 'Rob raises his espresso to his mouth.',
    flight: 'Rob breathes deeply in his seat as clouds pass.',
    dinner: 'Chris loses patience as Rob points at the peas.',
  }
  return (
    '<svg class="motion" viewBox="0 0 600 400" role="img" aria-label="' +
    description[id] +
    '" stroke="' +
    lineColour +
    '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">' +
    scene() +
    '</svg>'
  )
}
