// Short, pitched wooden taps. Each note is [pitch in Hz, offset, decay in seconds].
;(() => {
  const Audio = window.AudioContext || window.webkitAudioContext
  const button = document.querySelector('#sounds')
  if (!Audio || !button) return
  const key = 'rob-sightings:sound'
  const cues = {
    tap: [[587, 0, 0.09]],
    open: [
      [523, 0, 0.14],
      [784, 0.066, 0.21],
    ],
    close: [
      [494, 0, 0.09],
      [330, 0.046, 0.13],
    ],
    next: [[659, 0, 0.13]],
    prev: [[440, 0, 0.13]],
    swap: [
      [659, 0, 0.1],
      [880, 0.056, 0.17],
    ],
    reset: [
      [392, 0, 0.12],
      [523, 0.05, 0.15],
    ],
    random: [
      [392, 0, 0.12],
      [523, 0.055, 0.14],
      [659, 0.11, 0.15],
      [1047, 0.18, 0.22],
    ],
  }
  let audio,
    active,
    enabled = true
  try {
    enabled = localStorage.getItem(key) !== 'off'
  } catch {
    /* Storage can be unavailable in a private tab. */
  }

  function update() {
    button.hidden = false
    button.setAttribute('aria-pressed', String(enabled))
    button.title = enabled ? 'Mute sounds' : 'Enable sounds'
  }
  function fade() {
    if (!active) return
    active.gain.setTargetAtTime(0, audio.currentTime, 0.005)
    active = null
  }
  function play(name) {
    if (!enabled) return
    try {
      audio ??= new Audio({ latencyHint: 'interactive' })
      if (audio.state !== 'running') audio.resume().catch(() => {})
      fade()
      const bus = audio.createGain()
      bus.connect(audio.destination)
      active = bus
      const now = audio.currentTime
      const notes = cues[name]
      for (const [hz, offset, length] of notes) {
        const start = now + offset
        // A soft fundamental with a much shorter, bell-like overtone.
        for (const [multiple, volume, duration] of [
          [1, 0.105, length],
          [2.006, 0.022, length * 0.52],
        ]) {
          const osc = audio.createOscillator()
          const envelope = audio.createGain()
          const end = start + duration
          osc.frequency.setValueAtTime(hz * multiple * 1.055, start)
          osc.frequency.exponentialRampToValueAtTime(hz * multiple, start + 0.028)
          envelope.gain.setValueAtTime(0, start)
          envelope.gain.linearRampToValueAtTime(volume, start + 0.006)
          envelope.gain.exponentialRampToValueAtTime(0.0001, end)
          osc.connect(envelope).connect(bus)
          osc.start(start)
          osc.stop(end + 0.005)
          osc.onended = () => {
            osc.disconnect()
            envelope.disconnect()
          }
        }
      }
      const last = notes[notes.length - 1]
      window.setTimeout(
        () => {
          bus.disconnect()
          if (bus === active) active = null
        },
        (last[1] + last[2]) * 1000 + 250,
      )
    } catch {
      // A browser that blocks audio can still run the map.
      button.hidden = true
      enabled = false
    }
  }
  update()
  button.addEventListener('click', () => {
    enabled = !enabled
    update()
    try {
      localStorage.setItem(key, enabled ? 'on' : 'off')
    } catch {}
    if (enabled) play('open')
    else fade()
  })

  // Listen before a gallery filter replaces its own button.
  document.addEventListener(
    'click',
    (e) => {
      const target = e.target.closest('button, a')
      if (!target || target === button || target.disabled || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (
        target.matches(
          '.spot, .tile, .country-box, #flight-pin, [href="#museum"], .exhibit-pin, [href="#derby"]',
        )
      )
        play('open')
      else if (target.matches('.random')) play('random')
      else if (target.matches('.exit')) play('close')
      else if (target.matches('#prev, #next, #reset, #home-map'))
        play(target.id === 'home-map' ? 'reset' : target.id)
      else if (target.matches('#zoom-in, #zoom-out')) play(target.id === 'zoom-in' ? 'next' : 'prev')
      else if (
        target.matches(
          '.brand, .tab, #filters button, #about, #world-view, #replay button, #page button, #counter button, #museum button, #timeline button, #time-stories, #skip-intro, #intro-again',
        )
      )
        play('tap')
    },
    true,
  )
  document.addEventListener('keydown', (e) => {
    if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return
    if (e.target.closest('#reader') && ['ArrowRight', 'ArrowLeft'].includes(e.key)) {
      play(e.key === 'ArrowRight' ? 'next' : 'prev')
    } else if (e.target.closest('#viewport')) {
      if (['+', '='].includes(e.key)) play('next')
      if (e.key === '-') play('prev')
      if (e.key === 'Home') play('reset')
    }
  })
  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('cancel', () => play('close'))
    dialog.addEventListener(
      'click',
      (e) => {
        if (e.target !== dialog) return
        const r = dialog.getBoundingClientRect()
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
          play('close')
      },
      true,
    )
  }
})()
