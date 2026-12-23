const key = 'horario:mis-aventuras:hoy'

export function createToday(validIds, onChange) {
  const allowed = new Set(validIds)
  let day = new Date().toDateString()
  let checks = new Set()
  let persistent = true
  let timer

  function save(current = checks) {
    if (!persistent) return
    try {
      if (current.size) {
        localStorage.setItem(key, JSON.stringify({ day, checks: [...current] }))
      } else {
        localStorage.removeItem(key)
      }
    } catch {
      // Keep the current session usable even if writes are blocked.
      persistent = false
    }
  }

  function read() {
    let raw
    try {
      raw = localStorage.getItem(key)
    } catch {
      persistent = false
      return checks
    }
    if (raw === null) return new Set()

    let saved
    try {
      saved = JSON.parse(raw)
    } catch {
      saved = null
    }
    if (saved?.day === day && Array.isArray(saved.checks)) {
      return new Set(saved.checks.filter(id => allowed.has(id)))
    }
    // Discard stale or unreadable data, including when reopening after midnight.
    const empty = new Set()
    save(empty)
    return empty
  }

  function sync(notify = true) {
    const previous = checks
    const wasPersistent = persistent
    const now = new Date()
    const newDay = day !== now.toDateString()
    if (newDay) {
      day = now.toDateString()
      checks = new Set()
    }
    if (persistent) checks = read()

    // Local calendar midnight also handles days shorter or longer than 24 hours.
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
    clearTimeout(timer)
    timer = setTimeout(sync, midnight - now)

    const changed = checks.size !== previous.size || [...checks].some(id => !previous.has(id))
    if (notify && (newDay || wasPersistent !== persistent || changed)) onChange()
  }

  sync(false)
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) sync()
  })
  window.addEventListener('pageshow', sync)
  window.addEventListener('focus', sync)
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) sync()
  })

  return {
    get date() { return new Date() },
    get persistent() { return persistent },
    has(id) { return checks.has(id) },
    toggle(id) {
      if (!allowed.has(id)) return
      sync()
      if (!checks.delete(id)) checks.add(id)
      save()
    },
    reset() {
      sync()
      checks.clear()
      save()
    },
  }
}
