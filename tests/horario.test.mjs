import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { activities, missions, adventures } from '../schedule.js'
import { resources } from '../resources.js'
import { illustration } from '../illustrations.js'
import { createToday } from '../today.js'

test('El horario cubre el día completo y cada bloque tiene ideas y lectura', () => {
  assert.equal(activities.length, 19)
  assert.equal(activities[0].start, '06:00')
  assert.equal(activities.at(-1).start, '20:30')
  assert.equal(activities.at(-1).end, '')
  assert.equal(missions.length, 5)
  assert.equal(adventures.length, 7)
  assert.equal(new Set([...activities, ...missions].map(item => item.id)).size, 24)
  activities.forEach((item, i) => {
    if (i) assert.equal(activities[i - 1].end, item.start)
    assert.match(illustration(i), /<path|<circle/)
  })
  assert.deepEqual(activities.filter(a => a.optional === 'weekend').map(a => a.id), ['khan', 'duolingo'])
  assert.deepEqual(activities.filter(a => a.optional === 'always').map(a => a.id), ['proyecto'])
  for (const item of [...activities, ...adventures]) {
    assert.ok(item.ideas.length >= 2)
    const { sources } = resources[item.resource]
    assert.ok(sources.length)
    assert.ok(sources.every(source => source.author && source.year && source.url.startsWith('https://')))
  }
})

test('Solo persisten los checks del día actual y se tolera el almacenamiento bloqueado', t => {
  const memory = new Map()
  globalThis.window = new EventTarget()
  globalThis.document = new EventTarget()
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    getItem: k => memory.get(k) ?? null,
    setItem: (k, v) => memory.set(k, v),
    removeItem: k => memory.delete(k),
  } })
  // Simular la medianoche local sin esperar al reloj real.
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: new Date(2026, 11, 25, 23, 59, 59).getTime() })
  const open = () => createToday(['leer', 'm-cuidado'], () => {})
  const first = open()
  first.toggle('leer')
  first.toggle('m-cuidado')
  first.toggle('desconocido')
  assert.equal(memory.size, 1)
  const second = open()
  assert.ok(second.has('leer') && second.has('m-cuidado') && !second.has('desconocido'))
  t.mock.timers.tick(1000)
  assert.equal(second.has('leer'), false)
  assert.equal(memory.size, 0)
  second.toggle('leer')
  second.reset()
  assert.equal(memory.size, 0)
  localStorage.setItem = () => { throw Error('QuotaExceededError') }
  second.toggle('m-cuidado')
  assert.equal(second.persistent, false)
  assert.ok(second.has('m-cuidado'))
})

test('Los iconos del manifiesto están disponibles localmente', async () => {
  const manifest = JSON.parse(await readFile(new URL('../app.webmanifest', import.meta.url)))
  for (const { src, sizes } of manifest.icons) {
    const bytes = await readFile(new URL('../' + src, import.meta.url))
    assert.equal(sizes, bytes.readUInt32BE(16) + 'x' + bytes.readUInt32BE(20))
  }
})
