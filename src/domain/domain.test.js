import { expect, test } from 'vitest'
import { livingCost } from './livingCost.js'
import { buildSimMeals, simulate } from './quickSim.js'
import { localDate, summarizeMeals } from './meals.js'

// 平均: 外食 990 / コンビニ弁当 625 / 自炊 204 / 買う飲み物 147
const days = { 外食: 5, コンビニ弁当: 10, 自炊: 15 }

test('ファイル名の日付は、端末の時刻の日付になる', () => {
  expect(localDate(new Date(2027, 0, 3, 0, 30))).toBe('2027-01-03')
  expect(localDate(new Date(2027, 0, 3, 23, 30))).toBe('2027-01-03')
})

test('かんたんシミュレーションの合計と、全部外食との差', () => {
  expect(simulate(days, 10)).toEqual({
    totalDays: 30,
    totalCost: 15730,
    savings: 13970,
    overLimit: false,
  })
  expect(simulate({ ...days, 自炊: 16 }, 0).overLimit).toBe(true)
})

test('カレンダーに反映した内訳の合計は、かんたんシミュレーションの合計と一致する', () => {
  const meals = buildSimMeals(days, 10)
  const summary = summarizeMeals(meals, 30)
  expect(summary.totalCost).toBe(simulate(days, 10).totalCost)
  expect(summary.byCategory.map((c) => c.count)).toEqual([5, 10, 15])
})

test('飲み物の日数が食事の日数より多いときは、食事のある日だけに付ける', () => {
  const meals = buildSimMeals({ 自炊: 2 }, 10)
  expect(Object.keys(meals)).toHaveLength(2)
  expect(summarizeMeals(meals, 30).drinkCost).toBe(147 * 2)
})

test('生活費は、食費に 1 日の食数を掛けて足す。空欄は 0 円', () => {
  const { monthlyFood, total } = livingCost({
    rent: 50000, foodCost: 10000, mealsPerDay: 3, utilities: 13000, internet: null, misc: '',
  })
  expect(monthlyFood).toBe(30000)
  expect(total).toBe(93000)
})
