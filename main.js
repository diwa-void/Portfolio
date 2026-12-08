/* Everything the pages need, in one plain script: no build step, no imports,
   so the files also work when opened straight from disk. */
(function () {
  'use strict'

  var CONTACT_EMAIL = 'thisisyourdiwa@gmail.com'
  var TIMEZONE = 'Asia/Kolkata'
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  document.documentElement.classList.add('js')

  /* ----------------------------------------------------------------- theme */
  function theme() {
    var root = document.documentElement
    var toggles = document.querySelectorAll('[data-theme-toggle]')
    var meta = document.querySelector('meta[name="theme-color"]')

    function current() {
      return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
    }

    function paint(name) {
      var dark = name === 'dark'
      root.setAttribute('data-theme', dark ? 'dark' : 'light')
      Array.prototype.forEach.call(toggles, function (toggle) {
        toggle.setAttribute('aria-checked', dark ? 'true' : 'false')
        toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode')
      })
      if (meta) meta.setAttribute('content', dark ? '#121110' : '#f2efe9')
    }

    paint(current())

    Array.prototype.forEach.call(toggles, function (toggle) {
      toggle.addEventListener('click', function () {
        var next = current() === 'dark' ? 'light' : 'dark'
        try {
          localStorage.setItem('theme', next)
        } catch (error) {
          /* private mode: the choice just will not persist */
        }
        paint(next)
      })
    })
  }

  /* ------------------------------------------------------------ preloader */
  function preloader() {
    var el = document.querySelector('[data-preloader]')
    if (!el) return

    var seen = false
    try {
      seen = sessionStorage.getItem('preloaded') === '1'
    } catch (error) {
      seen = false
    }

    if (seen || reduceMotion) {
      el.parentNode.removeChild(el)
      return
    }

    document.body.classList.add('is-locked')
    var countEl = el.querySelector('[data-count]')
    var start = null
    var done = false

    function finish() {
      if (done) return
      done = true
      el.classList.add('is-done')
      document.body.classList.remove('is-locked')
      try {
        sessionStorage.setItem('preloaded', '1')
      } catch (error) {
        /* private mode, nothing to remember */
      }
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el)
      }, 900)
    }

    function step(now) {
      if (start === null) start = now
      var progress = Math.min((now - start) / 1100, 1)
      var eased = 1 - Math.pow(1 - progress, 3)
      if (countEl) countEl.textContent = String(Math.round(eased * 100))
      if (progress < 1) window.requestAnimationFrame(step)
    }

    window.requestAnimationFrame(step)
    window.setTimeout(finish, 1500)
  }

  /* -------------------------------------------------------------- reveals */
  function reveals() {
    var items = document.querySelectorAll('.reveal, .line-mask')
    if (!items.length) return

    if (!('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(items, function (item) {
        item.classList.add('is-in')
      })
      return
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px' },
    )

    Array.prototype.forEach.call(items, function (item) {
      observer.observe(item)
    })
  }

  /* ---------------------------------------------------------------- clock */
  function clock() {
    var targets = document.querySelectorAll('[data-clock]')
    if (!targets.length) return

    var format
    try {
      format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: TIMEZONE })
    } catch (error) {
      format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' })
    }

    function tick() {
      var time = format.format(new Date())
      Array.prototype.forEach.call(targets, function (target) {
        target.textContent = time
      })
    }

    tick()
    window.setInterval(tick, 15000)
  }

  /* ------------------------------------------------------------------ nav */
  function nav() {
    var header = document.querySelector('[data-nav]')
    if (!header) return

    var last = window.scrollY
    window.addEventListener(
      'scroll',
      function () {
        var y = window.scrollY
        header.classList.toggle('is-hidden', y > last && y > 120)
        last = y
      },
      { passive: true },
    )
  }

  /* ---------------------------------------------------------- work cards */
  function workCards() {
    var cards = document.querySelectorAll('[data-tilt]')
    Array.prototype.forEach.call(cards, function (card) {
      card.addEventListener('mousemove', function (event) {
        var rect = card.getBoundingClientRect()
        card.style.setProperty('--x', event.clientX - rect.left + 'px')
        card.style.setProperty('--y', event.clientY - rect.top + 'px')
      })
      card.addEventListener('mouseenter', function () {
        card.classList.add('is-hover')
      })
      card.addEventListener('mouseleave', function () {
        card.classList.remove('is-hover')
      })
    })
  }

  /* ------------------------------------------------------------ lightbox */
  function lightbox() {
    var frames = document.querySelectorAll('[data-zoom]')
    if (!frames.length) return

    var box = document.createElement('div')
    box.className = 'lightbox'
    box.setAttribute('role', 'dialog')
    box.setAttribute('aria-modal', 'true')
    box.setAttribute('aria-label', 'Picture viewer')

    var big = document.createElement('img')
    var close = document.createElement('button')
    close.type = 'button'
    close.className = 'lightbox-close'
    close.setAttribute('aria-label', 'Close')
    close.textContent = '\u00d7'

    box.appendChild(big)
    box.appendChild(close)
    document.body.appendChild(box)

    var opener = null

    function open(frame) {
      var img = frame.querySelector('img')
      if (!img) return
      big.src = img.currentSrc || img.src
      big.alt = img.alt
      opener = frame
      box.classList.add('is-open')
      box.scrollTop = 0
      box.scrollLeft = 0
      document.documentElement.style.overflow = 'hidden'
      close.focus()
    }

    function shut() {
      box.classList.remove('is-open')
      document.documentElement.style.overflow = ''
      if (opener) opener.focus()
    }

    Array.prototype.forEach.call(frames, function (frame) {
      frame.addEventListener('click', function () {
        open(frame)
      })
      frame.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          open(frame)
        }
      })
    })

    box.addEventListener('click', function (event) {
      if (event.target !== big) shut()
    })
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && box.classList.contains('is-open')) shut()
    })
  }

  /* -------------------------------------------------------- contact form */
  function contactForm() {
    var form = document.querySelector('[data-contact-form]')
    if (!form) return

    var status = form.querySelector('[data-form-status]')

    form.addEventListener('submit', function (event) {
      event.preventDefault()
      var data = new FormData(form)
      var name = String(data.get('name') || '').trim()
      var email = String(data.get('email') || '').trim()
      var message = String(data.get('message') || '').trim()

      if (!name || !email || !message) {
        if (status) {
          status.hidden = false
          status.textContent = 'Add your name, email, and a sentence about what you need.'
        }
        return
      }

      var subject = 'Hello from ' + name
      var body = message + '\n\n— ' + name + ' (' + email + ')'
      window.location.href =
        'mailto:' +
        CONTACT_EMAIL +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body)

      if (status) {
        status.hidden = false
        status.textContent = 'Your mail app should be opening now with the message filled in.'
      }
    })
  }

  /* ----------------------------------------------------------------- misc */
  function year() {
    var targets = document.querySelectorAll('[data-year]')
    var value = String(new Date().getFullYear())
    Array.prototype.forEach.call(targets, function (target) {
      target.textContent = value
    })
  }

  theme()
  preloader()
  reveals()
  clock()
  nav()
  workCards()
  lightbox()
  contactForm()
  year()
})()
