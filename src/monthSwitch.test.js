import { render, cleanup } from '@testing-library/svelte'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App.svelte'

const july = { 0: { category: '外食', item: '7月の記録', cost: 1000 } }
const august = { 5: { category: '自炊', item: '8月の記録', cost: 200 } }
const july2025 = { 9: { category: '自炊', item: '2025年の記録', cost: 300 } }
const saved = (key) => JSON.parse(localStorage.getItem(key))
const shownMeals = () => [...document.querySelectorAll('.meal-name')].map((e) => e.textContent)
const selects = () => document.querySelectorAll('.month-display select')

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 6, 15) })
  localStorage.clear()
  localStorage.setItem('fs_meals_2026-7', JSON.stringify(july))
  localStorage.setItem('fs_meals_2026-8', JSON.stringify(august))
  localStorage.setItem('fs_meals_2025-7', JSON.stringify(july2025))
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

function expectAllKept() {
  expect(saved('fs_meals_2026-7')).toEqual(july)
  expect(saved('fs_meals_2026-8')).toEqual(august)
  expect(saved('fs_meals_2025-7')).toEqual(july2025)
}

// 今日を 2026年7月15日にしているので、初期表示は 2026年7月
test('選択欄で月を行き来しても、どちらの月の記録も残る', async () => {
  const user = userEvent.setup()
  render(App)

  await user.selectOptions(selects()[1], '8月')
  expect(shownMeals()).toEqual(['8月の記録'])
  expectAllKept()

  await user.selectOptions(selects()[1], '7月')
  expect(shownMeals()).toEqual(['7月の記録'])
  expectAllKept()
})

test('選択欄で年を行き来しても、どちらの年の記録も残る', async () => {
  const user = userEvent.setup()
  render(App)

  await user.selectOptions(selects()[0], '2025年')
  expect(shownMeals()).toEqual(['2025年の記録'])
  expectAllKept()

  await user.selectOptions(selects()[0], '2026年')
  expect(shownMeals()).toEqual(['7月の記録'])
  expectAllKept()
})
