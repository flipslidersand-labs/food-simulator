// かんたんシミュレーションの計算。月を選ばない目安なので 30 日で固定する。
import menus from '../data/menus.json'

export const SIM_DAYS = 30

const average = (items) => Math.round(items.reduce((s, i) => s + i.cost, 0) / items.length)

export const avgCosts = menus.categories.map((c) => ({
  name: c.name,
  color: c.color,
  avg: average(c.items),
}))
export const drinkAvg = average(menus.drinks.filter((d) => d.id !== 'home-tea'))

const eatOutAvg = avgCosts.find((c) => c.name === '外食').avg

export function simulate(days, drinkDays) {
  const totalDays = Object.values(days).reduce((a, b) => a + Number(b || 0), 0)
  const totalCost =
    avgCosts.reduce((s, c) => s + Number(days[c.name] || 0) * c.avg, 0) +
    Number(drinkDays || 0) * drinkAvg
  return {
    totalDays,
    totalCost,
    savings: SIM_DAYS * eatOutAvg - totalCost,
    overLimit: totalDays > SIM_DAYS,
  }
}

// 内訳を、月の初めから順に埋めた meals にする
export function buildSimMeals(days, drinkDays) {
  const meals = {}
  let day = 0
  for (const c of avgCosts) {
    for (let i = 0; i < Number(days[c.name] || 0) && day < SIM_DAYS; i++, day++) {
      meals[day] = { category: c.name, item: `${c.name}（平均）`, cost: c.avg }
    }
  }
  for (let i = 0; i < Math.min(Number(drinkDays || 0), day); i++) {
    meals[i].drink = { name: '飲み物（平均）', cost: drinkAvg }
  }
  return meals
}
