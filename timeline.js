'use strict'
;(() => {
  const slider = $('#year')
  const timeline = $('#timeline')
  const toggle = $('#time-toggle')
  const summary = $('#time-summary')
  const browse = $('#time-stories')
  const profileHeading = $('#profile-heading')
  const earliest = $('#early-years')
  const all = $('#all-years')
  const early = (s) => s.place === 'Australia' || s.id === 'heathrow' || s.id === 'taco'
  const yearOf = (s) => Number((s.estimate || s.date).match(/\d{4}/)[0])
  const decade = stories.filter((s) => !early(s))
  const ordered = (pool) => pool.slice().sort((a, b) => yearOf(b) - yearOf(a))
  const years = [...new Set(decade.map(yearOf))].sort()
  let selected = 'all'

  function fold(close) {
    timeline.classList.toggle('expanded', !close)
    toggle.setAttribute('aria-expanded', String(!close))
  }
  toggle.onclick = () => fold(timeline.classList.contains('expanded'))
  document.addEventListener('pointerdown', (e) => {
    if (!timeline.contains(e.target)) fold(true)
  })
  timeline.onkeydown = (e) => {
    if (e.key === 'Escape') {
      fold(true)
      toggle.focus()
    }
  }
  timeline.onfocusout = (e) => {
    if (!timeline.contains(e.relatedTarget)) fold(true)
  }

  function select(value, editURL = true) {
    selected = value
    const full = value === 'all'
    const formative = value === 'formative'
    const title = full ? 'Meet Rob' : formative ? 'The formative years' : 'Through ' + value
    if (destination) visit(null)
    unpeek()
    if (full) mapReports = stories
    else if (formative) mapReports = stories.filter(early)
    else mapReports = ordered(decade.filter((s) => yearOf(s) <= value))
    const total = mapReports.length
    const count = total + (total === 1 ? ' sighting' : ' sightings')
    earliest.setAttribute('aria-pressed', String(formative))
    all.setAttribute('aria-pressed', String(full))
    toggle.querySelector('span').textContent = full ? 'Timeline' : formative ? 'Early years' : title
    $('.time-heading').lastChild.textContent = full || formative ? 'Timeline' : String(value)
    slider.value = full ? 2026 : formative ? 2016 : value
    slider.style.setProperty('--progress', (slider.value - 2016) * 10 + '%')
    slider.setAttribute('aria-valuetext', full ? 'All years' : title)
    timeline.classList.toggle('year-active', !full && !formative)
    profile.classList.toggle('filtered', !full)
    profileHeading.textContent = title
    $('.profile-copy p').hidden = !full
    $('.profile-copy .random').hidden = !full
    browse.hidden = summary.hidden = full
    browse.textContent = 'Browse ' + count
    const inYear = decade.filter((s) => yearOf(s) === value)
    const next = years.find((y) => y > value)
    const detail = formative
      ? 'Childhood, the USA and Australia.'
      : inYear.length === 1
        ? inYear[0].title + (inYear[0].estimate ? ' · ' + inYear[0].estimate : '')
        : inYear.length
          ? inYear.length + ' new sightings in ' + value + '.'
          : 'No new sightings until ' + next + '.'
    summary.textContent = full ? '' : detail
    $('#total-text').textContent = count
    let locations = 0
    for (const pin of pins) {
      const entries = onMap(pin.place)
      pin.excluded = !entries.length
      if (!pin.excluded) locations++
      const spot = pin.node.querySelector('.spot')
      spot.setAttribute(
        'aria-label',
        pin.place + ', ' + entries.length + (entries.length === 1 ? ' sighting' : ' sightings'),
      )
      if (!pin.global) continue
      const inset = $(pin.place === 'USA' ? '#us-inset' : '#inset')
      inset.disabled = pin.excluded
      inset.title = pin.excluded ? 'No sightings here in this period' : 'Explore ' + pin.place
      $('#world-pins [data-region="' + pin.place + '"]').disabled = pin.excluded
    }
    $('#airway').hidden = !onMap('Heathrow').length
    $('#place-count').textContent = locations + (locations === 1 ? ' place' : ' places')
    layout()
    if (editURL)
      history.replaceState(null, '', full ? '#map' : formative ? '#formative' : '#through/' + value)
  }
  function syncTimeline() {
    const hash = location.hash
    const year = hash.match(/^#through\/(201[6-9]|202[0-6])$/)
    if (year && selected !== Number(year[1])) select(Number(year[1]), false)
    else if (hash === '#formative' && selected !== 'formative') select('formative', false)
    else if (selected !== 'all' && (hash === '#map' || !hash)) select('all', false)
  }
  slider.oninput = () => select(Number(slider.value))
  slider.onclick = () => {
    if (typeof selected !== 'number') select(Number(slider.value))
  }
  $('#first-year').onclick = () => select(2016)
  $('#last-year').onclick = () => select(2026)
  earliest.onclick = () => select('formative')
  all.onclick = () => select('all')
  browse.onclick = () => openStory(mapReports[0])
  window.addEventListener('hashchange', syncTimeline)
  syncTimeline()
})()
