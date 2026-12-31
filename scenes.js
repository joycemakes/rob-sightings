'use strict'

// The clips and map miniatures are sequences of separately posed stills.
const animations = {
  reviews: 'Chris holds up a phone. Rob leans in to inspect the restaurant reviews.',
  stomp: 'On a Derby pavement Rob stamps his feet with his arms folded. Chris waits beside him.',
  turkish: 'Chris suggests a Turkish restaurant. Rob raises a hand in protest and folds his arms.',
  plate: 'Rob reaches across with his fork and takes food from Chris’s plate. Chris raises an eyebrow.',
  tip: 'Chris leaves a tip on the tray. Rob points at it indignantly while Chris smiles.',
  heathrow: 'Young Rob hesitates at the aircraft door with his red suitcase.',
  network: 'Rob raises his espresso, takes a sip and puts it back.',
  flight: 'Rob sleeps with his mouth open by the aircraft window.',
  dinner: 'Rob jabs a finger at the peas. Chris rolls his eyes.',
  call: 'Chris handles the call with a smile while Rob sulks on the pavement.',
  loaf: 'Rob examines a slice of bread and waves it at Chris.',
  bursary: 'Rob checks his phone and hugs his wallet.',
  hinge: 'Rob swipes on his phone while Chris looks at the camera.',
  oils: 'Rob rubs his temple as the two men leave the restaurant.',
  salt: 'Rob picks up a burger beside a salt shaker and takes a bite.',
  keys: 'Rob hoists a huge bunch of keys, swings them and struggles to keep them up.',
  sign: 'Rob leans in to examine the zodiac wheel on his laptop, then pulls back in surprise.',
  rooster: 'Rob clamps his hands over his ears when the cockerel outside his window crows.',
  fireworks: 'Fireworks burst over Manchester as Rob stifles a yawn.',
  bank: 'Rob holds up a hand and turns his nose up at a job offer.',
  camera: 'Rob lifts his phone at the café table, takes a picture and checks the screen.',
  stars: 'A barista traces the zodiac chart as Rob tries to follow.',
  train: 'Rob checks his ticket, looks at the train and sinks into his hand.',
  bus: 'Rob follows a pheasant bobbing about outside the bus window.',
  truth: 'Rob thinks back to his confession and sheepishly raises a hand beside a closed door.',
  polling: 'Rob looks down at his rosette while his rival celebrates.',
  taco: 'Rob compares his receipt with an enormous taco bowl.',
  shoes: 'Rob beams as he splashes his foot under the tap in a school washbasin, then gives a thumbs-up.',
  period: 'Rob glances at the classroom clock, covers his face and peeks out again.',
  door: 'Sitting on the toilet, Rob kicks the bathroom door wide open and gives a sinister grin.',
  rebate: 'Rob compares his rail ticket with a photograph of a steak.',
  north: 'Rob turns a map this way and that over a bowl of noodles.',
  closed: 'Chris finds another restaurant while Rob sulks outside the closed steakhouse.',
  bar: 'Rob gestures towards the bar. Chris gives the camera a look.',
  cola: 'Rob takes a long sip of the Coke Chris bought him.',
  tiramisu: 'Rob takes a mouthful of tiramisu and closes his eyes to savour it.',
  camaro: 'Rob leans in for a closer look at a parked red sports car.',
  german: 'Rob scratches his head over a German textbook.',
  cleanup: 'Rob looks at the clock and nods off against his broom.',
  masters: 'Rob looks up at a towering stack of library books and ducks as the top one slips.',
  spare: 'Rob dangles a brass key and gestures towards the spare bed.',
  tickets: 'Rob glances from one train ticket to the other in disbelief.',
  platter: 'Rob raises his knife and fork over the Greek platter and dives in.',
  flood: 'A passing coach sends up a spray of water as Rob shelters under an umbrella.',
  bee: 'Rob cups his hands beneath a bee at the bus window and watches it fly away.',
  cool: 'Rob sinks back in his chair as the air conditioner ruffles his hair.',
  coach: 'Rob tosses an American football into the air and clutches it to his chest.',
  tie: 'Rob inspects a tie patterned with hexagons and it swings into his face.',
  heat: 'Rob waves a striped school tie over his head in triumph.',
  early: 'Rob wakes up, sees the time on the alarm clock and recoils from his coffee.',
  rehearsal: 'Rob tries out a schoolmaster’s scowl in the mirror and breaks into a grin.',
  names: 'A man in a bowler hat tips it to Rob, who returns the greeting with a nod.',
  aurora: 'Rob looks up as the southern lights appear above a lake in Tasmania.',
  clerk: 'Rob slides down in his chair between two piles of legal files.',
  electives: 'Rob counts to two on his fingers in front of a graph.',
  milk: 'Rob takes a sip of milk as the seasons change outside his kitchen window.',
  sandwich: 'Rob nearly falls asleep in his sandwich before jolting awake.',
  walk: 'Rob checks his walking route, glances at a signpost and settles back in his café chair.',
  tea: 'Rob lifts a green teapot and pours himself a cup of tea.',
  rent: 'Rob weighs up a pair of house keys on either side of a globe.',
  wedding: 'Rob leans over to examine the empty seat beside him at a wedding.',
  holiday: 'Rob holds his headphones and rocks back in his chair laughing at his laptop.',
  manhattan: 'Rob counts his train journeys on his fingers as Manhattan comes into view.',
  gettysburg: 'Rob nods off over a book in a hotel bathroom.',
  delaware: 'Rob does a double take at the side of a Delaware road.',
  pizza: 'Rob gets misty-eyed over a slice of pizza in Randolph.',
}
function mountMiniature(node, place) {
  const miniature = { Exeter: 'cafe', Derby: 'swipe', Heathrow: 'stairs', Croydon: 'flat' }[place]
  if (miniature) {
    const base = 'assets/films/mini-' + miniature
    node.classList.add('miniature')
    node.querySelector('.badge').innerHTML = `<picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="${base}-still.webp">
      <img src="${base}.webp" alt="" draggable="false">
    </picture>`
  }
}
const filmRevisions = { call: 6, welcome: 6, walk: 16, door: 17, milk: 17, shoes: 17 }
function sceneAsset(id, extension) {
  const revision = filmRevisions[id] ? '?v=' + filmRevisions[id] : ''
  return 'assets/films/' + id + '.' + extension + revision
}
function sceneFor(id, description = animations[id]) {
  if (!description) return ''
  return `<video class="motion" muted playsinline preload="none" poster="${sceneAsset(id, 'webp')}"
    aria-label="${attr(description)}" src="${sceneAsset(id, 'mp4')}"></video>`
}
function mountReportFilm(story) {
  const film = $('.stage .motion')
  const pause = $('.scene-pause')
  pause.hidden = !film
  pause.onclick = null
  if (!film) return
  film.loop = true
  film.muted = true
  function sync() {
    if (!film.isConnected) return
    const action = film.paused ? 'Play' : 'Pause'
    pause.title = action + ' animation'
    pause.setAttribute('aria-label', pause.title)
    pause.innerHTML = icon(film.paused ? 'play-film' : 'pause-film')
  }
  function play() {
    film.play().catch(sync)
  }
  film.onpause = film.onplay = sync
  film.onerror = () => {
    if (!film.isConnected) return
    pause.hidden = true
    film.outerHTML = clayPicture(story)
  }
  pause.onclick = () => {
    if (film.paused) {
      play()
      window.robVoice?.resume()
    } else {
      film.pause()
      window.robVoice?.pause()
    }
  }
  sync()
  if (!reducedMotion.matches) play()
}
