// iOS solo comunica el modo de la ventana actual. Una pestaña de Safari
// puede seguir ofreciendo ayuda aunque ya exista un icono en la pantalla de inicio.
export function setupInstall(button, showInstructions) {
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const mobile = ios || navigator.maxTouchPoints > 0 || /Android|Mobi/.test(navigator.userAgent)
  const standalone = matchMedia('(display-mode: standalone)')
  let pending
  let installed = false

  function refresh() {
    button.hidden = !mobile || installed || standalone.matches ||
      navigator.standalone === true || !(ios || pending)
  }

  function finish() {
    installed = true
    pending = null
    refresh()
  }

  window.addEventListener('beforeinstallprompt', event => {
    if (!mobile || standalone.matches || navigator.standalone) return
    event.preventDefault()
    installed = false
    pending = event
    refresh()
  })
  window.addEventListener('appinstalled', finish)
  standalone.addEventListener('change', refresh)
  window.addEventListener('pageshow', refresh)

  button.addEventListener('click', async () => {
    if (button.hidden) return
    if (!pending) return showInstructions()
    // Cada solicitud nativa solo puede usarse una vez.
    const request = pending
    pending = null
    refresh()
    try {
      const choice = await request.prompt() ?? await request.userChoice
      if (choice.outcome === 'accepted') finish()
    } catch {
      // El navegador puede retirar la solicitud antes del toque.
      refresh()
    }
  })
  refresh()
}
