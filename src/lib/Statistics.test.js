import { render, cleanup } from '@testing-library/svelte'
import { afterEach, expect, test } from 'vitest'
import { summarizeMeals } from '../domain/meals.js'
import Statistics from './Statistics.svelte'

afterEach(cleanup)

const ramen = { category: '外食', item: 'ラーメン', cost: 1000 }
const props = (meals) => ({ summary: summarizeMeals(meals, 31), totalDays: 31 })
const eatOutCost = () => document.querySelector('.breakdown-item .cost').textContent

test('食事を足したり消したりしても、カテゴリ別の金額が実際の合計と一致する', async () => {
  const { rerender } = render(Statistics, props({ 0: ramen }))
  expect(eatOutCost()).toBe('¥1,000')

  await rerender(props({ 0: ramen, 1: { ...ramen, drink: { name: 'お茶', cost: 150 } } }))
  expect(eatOutCost()).toBe('¥2,150')

  await rerender(props({ 0: ramen }))
  expect(eatOutCost()).toBe('¥1,000')
})
