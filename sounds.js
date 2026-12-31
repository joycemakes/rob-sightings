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

  // Dates distinguish remarks from other occasions from messages sent during dinner.
  const lines = {
    wait: ['Forty minutes till Chris is here.'],
    delay: ['From where? Why have you gotten off the train?'],
    photo: ['Eighteen forty-four and no sign of Chris.'],
    call: ['We’ll book and everything.', 'On the next dinner · 13 Jul 2026'],
    menu: ['But if you chose chateaubriand, you’re agreeing to top us up to afford it.'],
    hinge: ['Funniest Hinge profile I think I’ve ever seen.', '18 Dec 2025'],
    loaf: ['I started eating bread again to save time cooking.', '14 Jul 2025'],
    cola: ['I have entirely cut out Coca-Cola.', '26 Aug 2025'],
    dinner: ['One of the things I miss about America is generosity amongst friends.', '30 Apr 2026'],
    oils: ['I don’t think I need to start eating seed oils.', '16 Jul 2026'],
    hotel: ['I’m back in the hotel.'],
    promise: ['I’ll be making a statement on the use of funds allocated to me.'],
    bursary: ['So I’m going to keep the funds in PayPal.'],
    receipt: ['The funds are still locked in my PayPal.', '13 Jul 2026'],
    steak: ['There is no chateaubriand.'],
    money: ['Free money.', '10 Jul 2026 · 17:59'],
    heathrow: ['Every three months.'],
    salt: ['I don’t understand how anyone can achieve recommended salt intake. It’s so low.', '10 Oct 2025'],
    bank: ['I’ve only ever turned down two jobs.'],
    bus: ['First person on it. Wanted to see the countryside.'],
    truth: ['I’m too lazy to lie.'],
    polling: ['This was before the poop shower incident.'],
    manhattan: ['I never did the train in America other than once or twice into New York City.', '20 Oct 2025'],
    gettysburg: ['I would go in the bathroom and read for three hours until I was exhausted.', '11 Oct 2025'],
    delaware: ['There’s one down in Delaware I drove to once.', '3 Apr 2026'],
    pizza: ['God, I wish I could go back to two thousand.', '15 Jul 2025'],
    flight: ['I once slept the first thirteen hours of a sixteen-hour flight from L.A. to Melbourne.'],
    taco: ['Double scoop of every meat, double cheese sauce, double cheese, double guacamole.'],
    shoes: ['Today’s a ‘cool your dogs in the bathroom sink’ kinda day.', '22 Jun 2026'],
    period: ['I got the period mixed up and missed it.'],
    north: ['Feels odd being in the North.'],
    rebate: ['I think we might just top up the steak with the sixteen pound eighty-two rebate I’m going to get from my late train.'],
    fireworks: ['They’re setting fireworks off in Manchester for a quarter-final victory.'],
    tiramisu: ['They have slamming tiramisu at the pizza place I go to in Exeter.'],
    train: ['Missed my interview. Got the train, first one of the day. It broke down. Missed the connection.'],
    cleanup: ['I could clean up Exeter in seventy-two hours if I was given the chance.'],
    bee: ['I watched a bee on the bus today. I felt sad for it.'],
    cool: ['So today, all but one period, I just sat in the detention room.'],
    heat: ['I won. I WON!'],
    aurora: ['I once saw the southern lights very faintly in Tasmania.'],
    sign: ['Do I just treat this like any other birth and put it into one of those sign generators?'],
    sandwich: ['Problem is, I get sleepy from the carbs.'],
    network: ['I drink espressos, slowly.'],
    duck: ['I got the duck.'],
    rooster: ['Diamonds are made under this sort of pressure.'],
    keys: ['The nice bit.'],
    clerk: ['He tolerated me.'],
    feet: ['Feet got a bit hot, so cooled them off in the restaurant.'],
    camera: ['I’ve started to realise that part of my hero’s journey is my realising that I’m American.'],
    stars: ['Like, he said Neptune isn’t in Aries.'],
    door: ['I need, like, an astronaut urine system.', '5 Jan 2026'],
    camaro: ['Saw a nineties Camaro with Nebraska plates in Exeter today.'],
    german: ['I know what a noun is, verb and adverb.'],
    masters: ['So I said, fine, I’ll just do the M.A.'],
    spare: ['I offered Chris to move into the spare room at my place.'],
    tickets: ['I would get on a train just to ride it and turn around if it wasn’t so expensive.'],
    platter: ['Chris and I got this Greek platter.'],
    flood: ['So for the last three weeks it’s been bus replacements, which are miserable.'],
    coach: ['So I need to figure out how to coach basketball.'],
    tie: ['On my first day the head teacher told me to wear a tie.'],
    early: ['Met a new level of wife guy today.'],
    rehearsal: ['I gave out a lot of warnings.'],
    names: ['So he became Gentlemanly Rob and I remained Big Rob.'],
    electives: ['I’m two electives away from having an economics degree in Tasmania.'],
    milk: ['I am like a milk sommelier at this point.'],
    walk: ['I think I can do the full nine-mile walk and get the bus back.'],
    tea: ['Helps me land softly.'],
    rent: ['I’m going to move to Auckland once I’ve done my year of teaching and we’re going to become best bros.', '29 Dec 2025'],
    wedding: ['Because of me.'],
    holiday: ['Now, it’s time for a well-earned rest.'],
  }

  // The clay character's imaginary thoughts have a separate visual treatment.
  const thoughts = {
    reviews: 'Can we check the one-star reviews? I usually find those are my sort of people.',
    stomp: 'Ring them again, Chris. Tell them I’ve stopped walking.',
    turkish: 'I’ll have a kebab, Chris. Do they do an English one?',
    plate: 'It came off your plate, Chris. Obviously it goes on your half of the bill.',
    tip: 'Chris, what are you giving her money for? I’ve had to sit here all evening.',
    closed: 'There’s a kebab place round the corner. We could save an absolute fortune of somebody else’s money.',
    bar: 'If I go behind the bar, does it become an American diner?',
    ballot: 'How do I swipe left on the result?',
    phone: 'Ask if they do collection. As in, can they come and collect me?',
    welcome: 'I’m the ‘we’. He did the ringing.',
    swiping: 'I’ve put ‘good listener’. What did you say, Chris?',
    tesco: 'I’d recognise that loaf anywhere. We go to the same Tesco.',
    drink: 'I’ve completely given up buying Coke. Chris bought this one.',
    headache: 'Has somebody cooked the lighting in sunflower oil?',
    booking: 'Ring them again. They might think we’ve arrived and gone home.',
    peas: 'I had one pea. I’m prepared to round that up to two.',
    window: 'When I said I wanted a window seat, I meant in the house.',
    burger: 'Is there a low-burger way of getting the same amount of salt?',
    coffee: 'I’ve got a meeting at three with the coffee I ordered at two.',
    snooze: 'Is there a snooze button on the actual bird?',
    passive: 'It says ‘passive income’. Why am I on a train?',
    podcast: 'I had to pause my podcast. The Year Elevens were doing a better one.',
    branch: 'They wanted me in the branch during opening hours.',
    double: 'I asked for double everything. I was quite clear that didn’t include the price.',
    alibi: 'I did have an alibi. It involved going upstairs to get it.',
    invoice: 'I’ve done you a favour, Chris. Who do I invoice in New Zealand?',
    buzz: 'Has anybody pressed the bell for that bee?',
    cow: 'I’m getting grass. Quite a strong hint of cow.',
    rockets: 'Save a couple. I’ve got an interview in the morning.',
    busback: 'I’ve done the nine miles on Google Maps. It’s mainly scrolling.',
    alarmclock: 'I set an alarm for half seven to see if I felt like getting up. I didn’t.',
  }
  const alternatives = {
    dinner: 'peas',
    heathrow: 'window',
    salt: 'burger',
    network: 'coffee',
    rooster: 'snooze',
    keys: 'passive',
    bus: 'podcast',
    bank: 'branch',
    taco: 'double',
    truth: 'alibi',
    rent: 'invoice',
    bee: 'buzz',
    milk: 'cow',
    fireworks: 'rockets',
    walk: 'busback',
    holiday: 'alarmclock',
    call: 'booking',
    loaf: 'tesco',
    hinge: 'swiping',
    oils: 'headache',
  }
  const heardThought = new Set()
  function story(id, host, tapped = false) {
    const alternate = alternatives[id]
    const thought = alternate && !heardThought.has(id)
    if (!speak(thought ? alternate : id, host, tapped)) return
    if (thought) heardThought.add(id)
    else heardThought.delete(id)
  }

  // Reuse the same media element for consecutive scenes on mobile browsers.
  const player = document.createElement('audio')
  let line, captionTimer
  function stopVoice() {
    clearTimeout(captionTimer)
    if (!line) return
    line.caption?.remove()
    line = null
    player.pause()
    player.removeAttribute('src')
    player.load()
  }
  function runVoice() {
    const current = line
    player.play().catch(() => {
      if (line === current && !current.paused) stopVoice()
    })
  }
  player.onplaying = () => {
    if (!player.paused) showCaption()
  }
  function showCaption() {
    if (!line || line.caption) return
    const joke = thoughts[line.id]
    const [quote, date] = lines[line.id] || []
    const caption = document.createElement('span')
    caption.className = joke ? 'voice-caption thought' : 'voice-caption'
    caption.dataset.line = line.id
    if (joke) {
      const description = document.createElement('span')
      description.className = 'sr-only'
      description.textContent = 'Imagined thought. '
      caption.append(description)
    }
    if (date) {
      const context = document.createElement('small')
      context.textContent = date
      caption.append(context)
    }
    const words = document.createElement('span')
    words.textContent = joke || '“' + quote + '”'
    caption.append(words)
    line.host.append(caption)
    line.caption = caption
    if (line.host.id === 'museum-display') {
      const room = line.host.closest('dialog')
      const overflow = caption.getBoundingClientRect().bottom - room.getBoundingClientRect().bottom
      if (overflow > 0) room.scrollTop += overflow + 12
    }
  }
  player.onended = () => {
    if (!line || !player.ended) return
    line.finished = true
    if (line.host.id !== 'museum-display') captionTimer = setTimeout(stopVoice, 1100)
  }
  player.onerror = () => {
    if (player.error) stopVoice()
  }
  function speak(id, host, tapped = false) {
    stopVoice()
    if (!host || !(lines[id] || thoughts[id]) || document.hidden) return false
    if (!enabled && !tapped) return false
    line = { id, host }
    if (!enabled) {
      showCaption()
      captionTimer = setTimeout(stopVoice, 4500)
      return true
    }
    fade()
    player.src = 'assets/voice/' + id + '.mp3'
    runVoice()
    return true
  }
  function pauseVoice() {
    if (!line || line.finished) return
    line.paused = true
    player.pause()
  }
  function resumeVoice() {
    if (!line?.paused || !enabled || document.hidden) return
    line.paused = false
    runVoice()
  }
  window.robVoice = { story, play: speak, stop: stopVoice, pause: pauseVoice, resume: resumeVoice }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopVoice()
  })
  window.addEventListener('pagehide', stopVoice)

  // Use the existing speaker switch inside the active dialog.
  const anchor = document.querySelector('#menu-toggle')
  function placeSwitch() {
    const target =
      document.querySelector('#museum[open] .museum-footer') ||
      document.querySelector('#replay[open] .film-tools') ||
      document.querySelector('#reader[open] .scene-controls')
    if (target) {
      if (button.parentNode !== target) target.insertBefore(button, target.lastElementChild)
    } else if (button.parentNode !== anchor.parentNode) anchor.before(button)
  }
  const observer = new MutationObserver(placeSwitch)
  for (const dialog of document.querySelectorAll('#reader, #museum, #replay'))
    observer.observe(dialog, { attributes: true, attributeFilter: ['open'] })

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
      if (!target || target === button || target.matches('.hear-rob') || target.disabled || e.ctrlKey || e.metaKey || e.shiftKey) return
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
