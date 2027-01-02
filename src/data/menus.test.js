import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import menus from './menus.json'

test('README の食事メニューが menus.json と一致する', () => {
  const readme = readFileSync('README.md', 'utf8')
  const section = readme.split('## 食事メニュー\n')[1].split('\n## ')[0]
  const listed = section.split('\n').filter((line) => line.startsWith('- '))
  const expected = [...menus.categories.flatMap((c) => c.items), ...menus.drinks].map(
    (i) => `- ${i.name} ${i.cost}円`
  )
  expect(listed).toEqual(expected)
})
