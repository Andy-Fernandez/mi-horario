import { setupInstall } from './install.js'
import { activities, missions, adventures } from './schedule.js'
import { resources } from './resources.js'
import { illustration, weeklyIllustration } from './illustrations.js'
import { createToday } from './today.js'

const $ = selector => document.querySelector(selector)
const $$ = selector => document.querySelectorAll(selector)
const icon = name => `<svg class="icon ${name}" aria-hidden="true"><use href="./assets/icons.svg#${name}"/></svg>`
const drawing = body => `<svg aria-hidden="true" viewBox="0 0 48 48">${body}</svg>`
const star = drawing(`<path fill="#ffb315" stroke="#ed9210" stroke-width="2" d="M21 5q3-5 6 0l5 10 11 2q5 1 1 5l-8 8 2 11q1 5-4 3l-10-6-10 6q-5 2-4-3l2-11-8-8q-4-4 1-5l11-2Z"/>
  <path fill="#ffda37" d="M22 5q2-4 4 0l6 11 11 2-9 9q-9 7-22 10l1-8-9-10 13-3Z"/>
  <path d="m20 15 3-6" stroke="#fff9aa" stroke-width="3" stroke-linecap="round"/>`)
const trophy = drawing(`<path d="M12 10H4q0 14 13 15m19-15h8q0 14-13 15M24 27v11" fill="none" stroke="#ee9220" stroke-width="4" stroke-linejoin="round"/>
  <path fill="#ffb219" d="M10 5h28v9q0 17-14 18Q10 31 10 14Z"/><path fill="#ffdc43" d="M11 6h20v9q0 10-8 15Q11 27 11 13Z"/>
  <path fill="#fff9bd" d="m22 10 2.5 5 5.5 1-4 4 1 5-5-2.5-5 2.5 1-5-4-4 5.5-1Z"/>
  <rect x="9" y="4" width="30" height="4" rx="2" fill="#ffc320"/><path fill="#a36235" d="M16 36h16l3 8H13Z"/><path fill="#ffce44" d="M19 38h10v4H19Z"/>`)
const heart = drawing(`<path fill="#f34a65" d="M24 43Q1 29 2 17C3 4 17 1 24 11 32 1 46 5 46 17Q46 29 24 43"/><path fill="#ff7581" d="M24 38Q5 26 5 17C5 6 18 3 24 12Q34 2 41 11 46 24 24 38"/><path d="M10 17q0-5 5-6" stroke="white" stroke-width="3" stroke-linecap="round" fill="none"/>`)
const house = drawing(`<rect x="7" y="19" width="34" height="24" rx="3" fill="#ffd589"/><path fill="#f25c3e" d="M2 20 21 4q3-2 6 0l19 16-3 4L24 10 5 25Z"/><path fill="#bd643a" d="M13 43V27h10v16Z"/><path fill="#65cfff" stroke="white" stroke-width="2" d="M27 26h9v9h-9Z"/>`)
const missionArt = [heart, illustration(5), illustration(2), house, illustration(13)]
const ideaArt = adventures.map((_, i) => i === 6 ? star : weeklyIllustration(i))
const parentArt = { juego: 10, autonomia: 13, pantallas: 7, movimiento: 2, sueno: 17,
  casa: 9, aprendizaje: 1, lectura: 5, familia: 11 }
const periods = [['Mañana', 'sun'], ['Tarde', 'sunset'], ['Noche', 'moon']]
const periodAt = hour => hour < 13 ? 0 : hour < 19 ? 1 : 2
const range = item => item.end ? `${item.start} – ${item.end}` : item.start
const dialog = $('dialog')
const today = createToday([...activities, ...missions].map(item => item.id), refresh)
const dayIndex = () => (today.date.getDay() + 6) % 7
const optional = item => item.optional === 'always' || (item.optional === 'weekend' && dayIndex() >= 5)
let currentDate
let period
let chosePeriod = false
let page

function checkbox(item, tag = 'label') {
  return `<${tag} class="checkbox"><input type="checkbox" value="${item.id}" aria-label="${item.title}" ${today.has(item.id) ? 'checked' : ''}>
    <span>${icon('check')}</span></${tag}>`
}

function showActivities() {
  $$('#periods button').forEach((button, i) => button.setAttribute('aria-pressed', i === period))
  $('#activities').innerHTML = activities.map((item, i) => {
    if (periodAt(parseInt(item.start, 10)) !== period) return ''
    return `<div class="panel activity">
      <button data-open="activity/${i}" aria-haspopup="dialog">
        <span class="art tint-${i}">${illustration(i)}</span>
        <span class="item-copy"><span class="time">${range(item)} ${optional(item) ? '<small>Opcional</small>' : ''}</span>
          <span class="name">${item.title}</span></span>
        ${icon('chevron-right')}
      </button>
      ${checkbox(item)}
    </div>`
  }).join('')
}

function updateChecks() {
  $$('input[type=checkbox]').forEach(box => { box.checked = today.has(box.value) })
  const main = activities.filter(item => !optional(item))
  const count = list => list.filter(item => today.has(item.id)).length
  const complete = count(main)
  const extra = count(activities) - complete
  $('#progress-label').innerHTML = `<strong>${complete} de ${main.length}</strong> actividades<span class="long"> completadas</span>${extra ? ` · +${extra} ${extra > 1 ? 'extras' : 'extra'}` : ''}`
  $('.track span').style.clipPath = `inset(0 ${100 - 100 * complete / main.length}% 0 0 round 99px)`
  $('#mission-count').textContent = `${count(missions)}/${missions.length}`
  $('#warning').hidden = today.persistent
}

function refresh() {
  const date = today.date
  if (date.toDateString() !== currentDate) {
    currentDate = date.toDateString()
    const dateLabel = date.toLocaleDateString('es-ES', { weekday: 'long', month: 'long', day: 'numeric' })
    $('#date').textContent = dateLabel[0].toUpperCase() + dateLabel.slice(1)
    chosePeriod = false
    period = periodAt(date.getHours())
    showActivities()
    const index = dayIndex()
    $('#daily-idea').dataset.open = 'idea/' + index
    $('#daily-idea').innerHTML = `<span class="idea-label">${icon('lightbulb')} Idea de hoy</span>
      <strong>${adventures[index].title}</strong>
      <span class="action">Explorar idea ${icon('arrow-right')}</span>
      <img src="./assets/mapa.svg" alt="" width="154" height="128">`
    if (page === 'ideas') showLibrary()
  }
  updateChecks()
}

function showLibrary() {
  const parents = page === 'padres'
  const cards = parents ? Object.entries(resources) : Object.entries(adventures)
  $('#library').innerHTML = `<h1>${parents ? 'Para padres' : 'Ideas para mis aventuras'}</h1>
    <p>${parents ? 'Ideas para acompañarlo, con consejos y fuentes para seguir leyendo.' : 'Puedo mezclar ideas, inventar otras o elegir descansar.'}</p>
    <div class="grid">${cards.map(([key, item], i) => {
      const isToday = !parents && i === dayIndex()
      return `<button class="panel card ${isToday ? 'selected' : ''}" data-open="${parents ? 'resource' : 'idea'}/${key}" aria-haspopup="dialog">
        <span class="art tint-${parents ? parentArt[key] : i}">${parents ? illustration(parentArt[key]) : ideaArt[i]}</span>
        ${parents ? '' : `<span class="weekday">${item.day}${isToday ? ' · Hoy' : ''}</span>`}
        <strong>${item.title}</strong><span>${item.summary}</span>
        <span class="action">${parents ? 'Aprender más' : 'Ver ideas'} ${icon('arrow-right')}</span>
      </button>`
    }).join('')}</div>
    ${parents ? '' : '<p class="gentle">Los sábados y domingos, Khan Academy y Duolingo son opcionales.</p>'}`
}

function details(kind, key) {
  if (kind === 'install') return `
    <h2 id="detail-title">Instalar Mis Aventuras</h2>
    <p>Para abrir el horario desde la pantalla de inicio, sigue estos pasos en Safari.</p>
    <ol>
      <li>Toca <strong>Compartir</strong> (el cuadrado con una flecha hacia arriba). Puede estar en el menú de tres puntos.</li>
      <li>Elige <strong>Añadir a pantalla de inicio</strong>.</li>
      <li>Si aparece <strong>Abrir como app web</strong>, actívalo. Toca <strong>Añadir</strong>.</li>
    </ol>
    <div class="buttons"><button class="primary" data-close>Entendido</button></div>`
  if (kind === 'reset') return `
    <h2 id="detail-title">¿Reiniciar el día?</h2>
    <p>Se borrarán las marcas de las actividades y misiones de hoy en este dispositivo. También se reinician solas a medianoche.</p>
    <div class="buttons"><button class="secondary" data-close>Cancelar</button>
      <button class="primary" id="confirm-reset">Reiniciar día</button></div>`
  if (kind === 'resource' && Object.hasOwn(resources, key)) {
    const item = resources[key]
    return `<div class="detail-label">${icon('book-open')} Para padres</div>
      <h2 id="detail-title">${item.title}</h2><p>${item.summary}</p>
      <div class="tip"><h3>Para probar en casa</h3><p>${item.tip}</p></div>
      <h3>¿En qué se basa?</h3><p>${item.body}</p>
      ${item.sources.map(source => `<a class="source" href="${source.url}" target="_blank" rel="noopener noreferrer">
        <strong>${source.author} (${source.year}) ${icon('external-link')}</strong>${source.title}</a>`).join('')}`
  }
  const activity = kind === 'activity'
  const item = activity ? activities[key] : adventures[key]
  if (!item) return ''
  return `<div class="detail-label">
    <span class="art tint-${key}">${activity ? illustration(key) : ideaArt[key]}</span>
    ${activity ? range(item) + (optional(item) ? ' · Opcional' : '') : item.day}</div>
    <h2 id="detail-title">${item.title}</h2>
    ${item.id === 'proyecto' ? '<p>¿Qué me gustaría aprender o crear en vacaciones? Puedo avanzar a mi ritmo y volver a mi proyecto cuando tenga ganas.</p>' : ''}
    <h3>Ideas para elegir</h3><ul>${item.ideas.map(text => `<li>${text}</li>`).join('')}</ul>
    <div class="tip"><h3>Para mamá o papá</h3><p>${resources[item.resource].summary}</p>
      <button class="action" data-open="resource/${item.resource}">${icon('book-open')} Aprender más ${icon('arrow-right')}</button>
    </div>`
}

// Keep the native Back gesture useful inside a detail and its linked reading.
function renderDialog() {
  const { layers = [] } = history.state || {}
  const route = layers.at(-1)
  if (!route) {
    dialog.close()
    return
  }
  const body = details(...route.split('/'))
  $('#detail').innerHTML = `<div class="dialog-bar">
    ${layers.length > 1 ? `<button class="action" data-back>${icon('arrow-left')} Volver</button>` : ''}
    <button class="close" aria-label="Cerrar" data-close>${icon('x')}</button>
    </div><div class="dialog-content">${body}</div>`
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
  $('.close').focus({ preventScroll: true })
}

function closeDialog() {
  history.go(-history.state.layers.length)
}

function navigate() {
  const route = location.hash.slice(1)
  const next = ['ideas', 'padres', 'misiones'].includes(route) ? route : 'dia'
  if (next !== page) {
    const first = !page
    page = next
    const library = page === 'ideas' || page === 'padres'
    $('#home').hidden = library
    $('#home').classList.toggle('only-missions', page === 'misiones')
    $('#library').hidden = !library
    if (library) showLibrary()
    $$('nav a').forEach(a => {
      if (a.hash === '#' + page) a.setAttribute('aria-current', 'page')
      else a.removeAttribute('aria-current')
    })
    document.title = $('nav a[aria-current]').textContent.trim() + ' · Mis Aventuras'
    if (!first) {
      $('#contenido').focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
  }
  renderDialog()
}

$('#star').innerHTML = star
$('#periods').innerHTML = periods.map(([name, image], i) =>
  `<button data-period="${i}">${icon(image)}${name}</button>`).join('')
$('.mission-heading').insertAdjacentHTML('afterbegin', trophy)
$('#mission-list').innerHTML = missions.map((item, i) =>
  `<label class="mission"><span class="mini-art">${missionArt[i]}</span><span class="name">${item.title}</span>
    ${checkbox(item, 'span')}</label>`).join('')
setupInstall($('#install'), () => {
  history.pushState({ layers: ['install'] }, '')
  renderDialog()
})
$('#reset').dataset.open = 'reset'
document.addEventListener('change', event => {
  if (!event.target.matches('input[type=checkbox]')) return
  const id = event.target.value
  today.toggle(id)
  updateChecks()
  $('#updates').textContent = id.startsWith('m-')
    ? $('#mission-count').textContent.replace('/', ' de ') + ' misiones' : $('#progress-label').textContent
})
document.addEventListener('click', event => {
  if (event.target.closest('.skip')) {
    event.preventDefault()
    $('#contenido').focus()
    return
  }
  const button = event.target.closest('button')
  if (!button) {
    if (event.target === dialog) closeDialog()
    return
  }
  const data = button.dataset
  if (data.period !== undefined) {
    chosePeriod = true
    period = Number(data.period)
    showActivities()
  } else if (data.open) {
    const layers = [...(history.state?.layers || []), data.open]
    history.pushState({ layers }, '')
    renderDialog()
  } else if (data.back !== undefined) history.back()
  else if (data.close !== undefined) closeDialog()
  else if (button.id === 'confirm-reset') {
    today.reset()
    updateChecks()
    closeDialog()
    $('#updates').textContent = 'Se reiniciaron las actividades y misiones de hoy.'
  }
})
dialog.addEventListener('cancel', event => { event.preventDefault(); closeDialog() })
document.addEventListener('visibilitychange', () => {
  const now = periodAt(today.date.getHours())
  if (!document.hidden && !chosePeriod && period !== now && !dialog.open) {
    period = now
    showActivities()
  }
})
window.addEventListener('popstate', navigate)
refresh()
navigate()
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {
    $('#offline-warning').textContent = 'No se pudo preparar la app sin conexión. Vuelve a abrirla con internet para reintentar.'
    $('#offline-warning').hidden = false
  })
}
