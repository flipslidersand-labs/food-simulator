// 食事の記録(meals)の計算。画面にも保存先にも依存しない。
// meals のキーは 0 始まりの日(0 = 1日)、値は { category, item, cost, drink?: { name, cost } }
import menus from '../data/menus.json'

export const categories = menus.categories.map(({ name, color }) => ({ name, color }))

// 「毎日ラーメン」と比べるときの 1 食の値段
const ramenCost = menus.categories.flatMap((c) => c.items).find((i) => i.id === 'ramen').cost

export const daysInMonth = (year, month) => new Date(year, month, 0).getDate()

// 端末の時刻での YYYY-MM-DD(toISOString は UTC なので、日本の朝は前日になる)
export const localDate = (d) =>
  [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-')

export const mealCost = (meal) => meal.cost + (meal.drink?.cost ?? 0)

export function summarizeMeals(meals, totalDays) {
  const list = Object.values(meals)
  const selectedDays = list.length
  const totalCost = list.reduce((sum, m) => sum + mealCost(m), 0)
  const ramenTotal = totalDays * ramenCost
  return {
    selectedDays,
    totalCost,
    drinkCost: list.reduce((sum, m) => sum + (m.drink?.cost ?? 0), 0),
    avgCost: selectedDays > 0 ? Math.round(totalCost / selectedDays) : 0,
    ramenTotal,
    savings: ramenTotal - totalCost,
    byCategory: categories.map(({ name, color }) => {
      const own = list.filter((m) => m.category === name)
      return {
        name,
        color,
        count: own.length,
        cost: own.reduce((sum, m) => sum + mealCost(m), 0),
        percent: selectedDays > 0 ? Math.round((own.length / selectedDays) * 100) : 0,
      }
    }),
  }
}

// 月末を超える日の記録を落とす
export const clampToMonth = (meals, totalDays) =>
  Object.fromEntries(Object.entries(meals).filter(([day]) => Number(day) < totalDays))
