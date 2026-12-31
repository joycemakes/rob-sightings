'use strict'

// The clips and the small walking loop are sequences of separately posed stills.
const animations = {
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
}
function mountWalker(node, place) {
  const miniature = { Exeter: 'cafe', Derby: 'swipe', Heathrow: 'stairs', Croydon: 'flat' }[place]
  if (miniature) {
    const base = 'assets/films/mini-' + miniature
    node.classList.add('miniature')
    node.querySelector('.badge').innerHTML = `<picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="${base}-still.webp">
      <img src="${base}.webp" alt="" draggable="false">
    </picture>`
    return
  }
  const walker = document.createElement('img')
  walker.className = 'walker town-' + place
  walker.alt = ''
  walker.draggable = false
  walker.src = 'assets/films/ramble.webp'
  node.append(walker)
}
function sceneAsset(id, extension) {
  const revision = id === 'call' || id === 'welcome' ? '?v=6' : ''
  return 'assets/films/' + id + '.' + extension + revision
}
function sceneFor(id, description = animations[id]) {
  if (!description) return ''
  return `<video class="motion" muted playsinline preload="none" poster="${sceneAsset(id, 'webp')}"
    aria-label="${attr(description)}" src="${sceneAsset(id, 'mp4')}"></video>`
}
function mountReportFilm(story) {
  const film = $('.stage .motion')
  const still = $('.stage .picture')
  const toggle = $('.scene-toggle')
  const pause = $('.scene-pause')
  film.loop = true
  film.muted = true
  function sync() {
    pause.textContent = film.paused ? 'Resume' : 'Pause'
  }
  function play() {
    film.play().catch(sync)
  }
  function show(illustration) {
    still.hidden = !illustration
    film.hidden = pause.hidden = illustration
    toggle.textContent = illustration
      ? 'Play stop motion'
      : story.image.startsWith('films/')
        ? 'View still'
        : 'View illustration'
    if (illustration) film.pause()
    else play()
    sync()
  }
  film.onpause = film.onplay = sync
  film.onerror = () => {
    show(true)
    toggle.parentElement.hidden = true
  }
  toggle.onclick = () => show(!film.hidden)
  pause.onclick = () => (film.paused ? play() : film.pause())
  show(reducedMotion.matches)
}
