const toast = document.querySelector('.toast')
let toastTimer
function notify(message) {
  clearTimeout(toastTimer)
  toast.textContent = message
  toast.classList.add('show')
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400)
}

// Keep the shell prompt out of the clipboard and provide a fallback for local files.
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const active = document.activeElement
    const field = document.createElement('textarea')
    field.value = text
    field.readOnly = true
    field.style.cssText = 'position:fixed;left:-9999px;top:0'
    document.body.append(field)
    field.select()
    let copied = false
    try { copied = document.execCommand('copy') } finally {
      field.remove()
      active?.focus({preventScroll: true})
    }
    if (!copied) throw new Error('Clipboard unavailable')
  }
}

const icon = document.querySelector('.copy-icon').cloneNode(true)
for (const button of document.querySelectorAll('[data-copy]')) {
  const code = button.querySelector('code')
  const isPrompt = button.closest('.prompts')
  if (isPrompt) {
    button.append(icon.cloneNode(true))
    button.title = 'Copy prompt'
  }
  const action = document.createElement('span')
  action.className = 'sr-only'
  action.textContent = button.title
  button.querySelector('.copy-icon').append(action)
  const glyph = button.querySelector('use')
  let reset
  button.addEventListener('click', async () => {
    try {
      await copyText(code.textContent)
      clearTimeout(reset)
      glyph.setAttribute('href', '#tick')
      button.setAttribute('data-copied', '')
      notify(isPrompt ? 'Prompt copied' : 'Command copied')
      reset = setTimeout(() => {
        glyph.setAttribute('href', '#copy')
        button.removeAttribute('data-copied')
      }, 2000)
    } catch {
      const selection = window.getSelection()
      selection.selectAllChildren(code)
      notify('Text selected. Use your device’s Copy command.')
    }
  })
}

const videos = [...document.querySelectorAll('video')]
function stopOthers(video) {
  for (const other of videos) if (other !== video) other.pause()
}

function play(video, time) {
  stopOthers(video)
  video.controls = true
  video.nextElementSibling.hidden = true
  if (time !== undefined) video.currentTime = time
  video.play().catch(error => {
    if (error.name === 'AbortError') return
    notify('Use the video controls or download the MP4.')
  })
}

for (const video of videos) {
  const player = video.parentElement
  const cover = player.querySelector('.start')
  const chapters = [...player.closest('.demo').querySelectorAll('[data-time]')]
  video.controls = false
  cover.hidden = false
  cover.addEventListener('click', () => play(video, 0))
  video.addEventListener('play', () => stopOthers(video))
  video.addEventListener('ended', () => {
    video.controls = false
    cover.hidden = false
    for (const chapter of chapters) chapter.removeAttribute('aria-current')
  })
  video.addEventListener('timeupdate', () => {
    const active = chapters.filter(step => Number(step.dataset.time) <= video.currentTime).at(-1)
    for (const step of chapters) {
      if (step === active && !video.ended) step.setAttribute('aria-current', 'step')
      else step.removeAttribute('aria-current')
    }
  })
  for (const chapter of chapters) chapter.addEventListener('click', () => {
    play(video, Number(chapter.dataset.time))
    if (player.getBoundingClientRect().top < 0) player.scrollIntoView({block: 'center'})
  })
}

function activate(tab) {
  const list = tab.parentElement
  const selected = document.getElementById(tab.getAttribute('aria-controls'))
  for (const item of list.querySelectorAll('[role=tab]')) {
    const active = item === tab
    const panel = document.getElementById(item.getAttribute('aria-controls'))
    item.setAttribute('aria-selected', String(active))
    item.tabIndex = active ? 0 : -1
    panel.hidden = !active
    if (!active) panel.querySelector('video')?.pause()
  }
  return selected
}

for (const list of document.querySelectorAll('[role=tablist]')) {
  const tabs = [...list.querySelectorAll('[role=tab]')]
  for (const [i, tab] of tabs.entries()) {
    tab.addEventListener('click', () => activate(tab))
    tab.addEventListener('keydown', event => {
      const target = { ArrowLeft: (i + tabs.length - 1) % tabs.length, ArrowRight: (i + 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key]
      if (target === undefined) return
      event.preventDefault()
      tabs[target].focus()
      activate(tabs[target])
    })
  }
}
document.querySelector('.watch').addEventListener('click', () => {
  const panel = activate(document.getElementById('walkthrough-tab'))
  play(panel.querySelector('video'), 0)
})
