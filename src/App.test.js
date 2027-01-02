import { render, screen, cleanup } from '@testing-library/svelte'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App.svelte'

const fill = (n) =>
  Object.fromEntries(
    Array.from({ length: n }, (_, d) => [d, { category: '自炊', item: 'カレー', cost: 150 }])
  )
const summaryDays = () => document.querySelector('.summary-value').textContent
const statDays = () => document.querySelector('.stat-value').textContent
const barWidth = () => document.querySelector('.progress-bar').style.width

let exported
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 6, 15) })
  localStorage.clear()
  exported = undefined
  URL.createObjectURL = vi.fn((blob) => {
    exported = blob
    return 'blob:test'
  })
  URL.revokeObjectURL = vi.fn()
  vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.useRealTimers()
})

const readBlob = (blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsText(blob)
  })

// 今日を 2026年7月15日にしているので、初期表示は 2026年7月
async function goBack(user, months) {
  for (let i = 0; i < months; i++) await user.click(screen.getByText('‹'))
}

test('31日の月で全日入力すると、表示と CSV が 31 日分になる', async () => {
  localStorage.setItem('fs_meals_2026-7', JSON.stringify(fill(31)))
  const user = userEvent.setup()
  render(App)

  expect(summaryDays()).toBe('31 / 31日')
  expect(statDays()).toBe('31 / 31 日')
  expect(barWidth()).toBe('100%')

  await user.click(screen.getByText(/CSV にエクスポート/))
  const rows = (await readBlob(exported)).split('\n').slice(1)
  expect(rows).toHaveLength(31)
  expect(rows.at(-1)).toBe('7月31日,自炊,カレー,150,,0')
})

test('2月は分母が 28 日になる', async () => {
  const user = userEvent.setup()
  render(App)
  await goBack(user, 5)
  expect(summaryDays()).toBe('0 / 28日')
  expect(statDays()).toBe('0 / 28 日')
})

test('2月にかんたんシミュレーションを反映しても、月の日数を超えない', async () => {
  const user = userEvent.setup()
  render(App)
  await goBack(user, 5)
  await user.click(screen.getByText(/カレンダーに反映/))
  expect(summaryDays()).toBe('28 / 28日')
  expect(Object.keys(JSON.parse(localStorage.getItem('fs_meals_2026-2')))).toHaveLength(28)
})
