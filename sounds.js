// Short, pitched wooden taps. Each note is [pitch in Hz, offset, decay in seconds].
;(() => {
  const Context = window.AudioContext || window.webkitAudioContext
  const button = document.querySelector('#sounds')
  if (!button) return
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

  // A single spoken line can play at a time. Only explicit navigation starts it.
  const lines = {
    network: 'I drink espressos, slowly.',
    duck: 'I got the duck.',
    rooster: 'Diamonds are made under this sort of pressure.',
    keys: 'The nice bit.',
    clerk: 'He tolerated me.',
    feet: 'Feet got a bit hot, so cooled them off in the restaurant.',
  }
  let speaking, caption, captionTimer
  function stopVoice() {
    clearTimeout(captionTimer)
    caption?.remove()
    caption = null
    if (!speaking) return
    const player = speaking
    speaking = null
    player.pause()
    player.removeAttribute('src')
    player.load()
  }
  function speak(id, host) {
    stopVoice()
    if (!enabled || !host || !lines[id] || document.hidden) return
    fade()
    const player = document.createElement('audio')
    speaking = player
    player.onplaying = () => {
      if (player !== speaking || caption) return
      caption = document.createElement('span')
      caption.className = 'voice-caption'
      const label = document.createElement('strong')
      label.textContent = 'AI voice'
      caption.append(label, '“' + lines[id] + '”')
      host.append(caption)
    }
    player.onended = () => {
      if (player !== speaking) return
      speaking = null
      captionTimer = setTimeout(stopVoice, 1000)
    }
    const silent = () => {
      if (player === speaking) stopVoice()
    }
    player.onerror = silent
    player.src = 'assets/voice/' + id + '.mp3'
    player.play().catch(silent)
  }
  window.robVoice = { play: speak, stop: stopVoice }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopVoice()
  })
  window.addEventListener('pagehide', stopVoice)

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
    if (!enabled || !Context) return
    try {
      audio ??= new Context({ latencyHint: 'interactive' })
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
      fade()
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
    else {
      stopVoice()
      fade()
    }
  })

  // Listen in capture so a spoken line can fade the tap as soon as a sighting opens.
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
      else if (target.matches('#prev, #next, #home-map'))
        play(target.id === 'home-map' ? 'reset' : target.id)
      else if (target.matches('#zoom-in, #zoom-out')) play(target.id === 'zoom-in' ? 'next' : 'prev')
      else if (
        target.matches(
          '.brand, .tab, #menu-toggle, #about, #world-view, #replay button, #page button, #counter button, #museum button, #timeline button, #time-stories, #skip-intro, #intro-again',
        )
      )
        play('tap')
    },
    true,
  )
  document.addEventListener('keydown', (e) => {
    if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return
    if (e.key.toLowerCase() === 'm' && e.target.closest('#reader, #museum, #replay')) {
      button.click()
      return
    }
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
