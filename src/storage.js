// 保存先はこのファイルだけが知っている。
// キーと形を変えると、利用者の保存済みの記録が読めなくなる。変えるときは移す処理を足す。
function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value))

const mealsKey = (year, month) => `fs_meals_${year}-${month}`

export const loadMeals = (year, month) => read(mealsKey(year, month), {})
export const saveMeals = (year, month, meals) => write(mealsKey(year, month), meals)

export const loadQuickSim = () => read('fs_quicksim', null)
export const saveQuickSim = (state) => write('fs_quicksim', state)

export const loadLiving = () => read('fs_living', null)
export const saveLiving = (state) => write('fs_living', state)
