'use strict'

// The clips and map miniatures are sequences of separately posed stills.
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
