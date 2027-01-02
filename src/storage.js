// 保存先はこのファイルだけが知っている。
// Web は localStorage、iOS アプリは Preferences(UserDefaults)に置く。
// アプリの中の localStorage は、端末の容量が足りないときに iOS が消すことがあるため。
// キーと形を変えると、利用者の保存済みの記録が読めなくなる。変えるときは移す処理を足す。
import { Capacitor } from '@capacitor/core'
import { Preferences } from '@capacitor/preferences'

const PREFIX = 'fs_'

// アプリのときだけ使う、Preferences の写し。画面が待たずに読めるように、起動時に全部読む
let cache = null

// 画面を出す前に 1 回呼ぶ。失敗したら画面を出さないこと(空の記録で上書きしてしまう)
export async function initStorage() {
  if (!Capacitor.isNativePlatform()) return

  const loaded = new Map()
  const { keys } = await Preferences.keys()
  for (const key of keys.filter((k) => k.startsWith(PREFIX))) {
    loaded.set(key, (await Preferences.get({ key })).value)
  }
  // localStorage に保存していた版の記録を引き継ぐ。移した後の記録は上書きしない
  for (const key of Object.keys(localStorage).filter((k) => k.startsWith(PREFIX))) {
    if (loaded.has(key)) continue
    const value = localStorage.getItem(key)
    await Preferences.set({ key, value })
    loaded.set(key, value)
  }
  cache = loaded
}

function read(key, fallback) {
  try {
    return JSON.parse(cache ? (cache.get(key) ?? null) : localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

function write(key, data) {
  const value = JSON.stringify(data)
  if (!cache) {
    localStorage.setItem(key, value)
    return
  }
  if (cache.get(key) === value) return
  cache.set(key, value)
  Preferences.set({ key, value }).catch((error) => console.error('保存に失敗:', key, error))
}

const mealsKey = (year, month) => `${PREFIX}meals_${year}-${month}`

export const loadMeals = (year, month) => read(mealsKey(year, month), {})
export const saveMeals = (year, month, meals) => write(mealsKey(year, month), meals)

export const loadQuickSim = () => read('fs_quicksim', null)
export const saveQuickSim = (state) => write('fs_quicksim', state)

export const loadLiving = () => read('fs_living', null)
export const saveLiving = (state) => write('fs_living', state)
