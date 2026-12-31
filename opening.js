'use strict'
;(() => {
  const opening = $('#opening')
  const film = $('#opening video')
  const skip = $('#skip-intro')
  const root = document.documentElement
  const rest = [$('header'), $('main')]
  const picture = $('.profile .portrait')
  let timer, take
  let returnTo
  function end() {
    if (!take) return
    clearTimeout(timer)
    take.abort()
    take = null
    film.pause()
    opening.getAnimations({ subtree: true }).forEach((effect) => effect.cancel())
    root.classList.remove('opening')
    rest.forEach((el) => (el.inert = false))
    if (returnTo) returnTo.focus({ preventScroll: true })
    returnTo = null
  }
  function reveal() {
    if (!take || reducedMotion.matches) return end()
    const first = film.getBoundingClientRect(),
      last = picture.getBoundingClientRect()
    if (!last.width || !last.height) return end()
    const dx = last.left + last.width / 2 - first.left - first.width / 2
    const dy = last.top + last.height / 2 - first.top - first.height / 2
    const ratio = Math.min(last.width / first.width, last.height / first.height)
    const opts = { duration: 680, fill: 'forwards', easing: 'cubic-bezier(.4,0,.15,1)' }
    opening.animate(
      [
        { backgroundColor: '#ffcd25' },
        { backgroundColor: 'transparent', offset: 0.78 },
        { backgroundColor: 'transparent' },
      ],
      opts,
    )
    $('.intro-brand').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards' })
    film.animate(
      [
        { transform: 'none', opacity: 1 },
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + ratio + ')', opacity: 1, offset: 0.85 },
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + ratio + ')', opacity: 0 },
      ],
      opts,
    ).onfinish = end
  }
  function start(repeat) {
    clearTimeout(window.introFailsafe)
    take = new AbortController()
    const options = { signal: take.signal }
    if (repeat) returnTo = $('#menu-toggle')
    root.classList.add('opening')
    rest.forEach((el) => (el.inert = true))
    skip.focus({ preventScroll: true })
    skip.addEventListener('click', end, options)
    document.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape') end()
      },
      options,
    )
    window.addEventListener('hashchange', end, options)
    film.addEventListener('ended', reveal, options)
    film.addEventListener('error', end, options)
    film.muted = true
    film.poster = 'assets/films/first-pose.webp'
    film.src = 'assets/films/meet-rob.mp4'
    timer = setTimeout(end, 4800)
    try {
      localStorage.setItem('rob-intro-v1', 'seen')
    } catch {}
    const attempt = take
    film.play().catch(() => {
      if (take === attempt) end()
    })
  }
  $('#intro-again').onclick = () => {
    guide.close()
    start(true)
  }
  if (root.classList.contains('opening')) start(false)
})()
