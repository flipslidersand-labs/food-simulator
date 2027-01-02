import { beforeEach, expect, test, vi } from 'vitest'

const env = vi.hoisted(() => ({ native: true, store: new Map() }))
vi.mock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: () => env.native } }))
vi.mock('@capacitor/preferences', () => ({
  Preferences: {
    keys: vi.fn(async () => ({ keys: [...env.store.keys()] })),
    get: vi.fn(async ({ key }) => ({ value: env.store.get(key) ?? null })),
    set: vi.fn(async ({ key, value }) => void env.store.set(key, value)),
  },
}))

const meals = { 0: { category: '自炊', item: 'カレー', cost: 200 } }

// 読み込み直しは、アプリを開き直したのと同じ
async function launch() {
  vi.resetModules()
  const storage = await import('./storage.js')
  await storage.initStorage()
  return storage
}

beforeEach(() => {
  env.native = true
  env.store.clear()
  localStorage.clear()
})

test('アプリでは Preferences に保存し、localStorage が消えても読める', async () => {
  ;(await launch()).saveMeals(2027, 1, meals)
  expect(localStorage).toHaveLength(0)
  expect((await launch()).loadMeals(2027, 1)).toEqual(meals)
})

test('localStorage に保存していた版の記録を引き継ぎ、移した後の記録は上書きしない', async () => {
  localStorage.setItem('fs_meals_2027-1', JSON.stringify(meals))
  const storage = await launch()
  expect(storage.loadMeals(2027, 1)).toEqual(meals)

  storage.saveMeals(2027, 1, {})
  expect((await launch()).loadMeals(2027, 1)).toEqual({})
})

test('Preferences を読めないときは、失敗を呼び出し元に伝える', async () => {
  const { Preferences } = await import('@capacitor/preferences')
  Preferences.keys.mockRejectedValueOnce(new Error('unavailable'))
  await expect(launch()).rejects.toThrow('unavailable')
})

test('Web では localStorage に保存する', async () => {
  env.native = false
  ;(await launch()).saveMeals(2027, 1, meals)
  expect(JSON.parse(localStorage.getItem('fs_meals_2027-1'))).toEqual(meals)
  expect(env.store.size).toBe(0)
})
