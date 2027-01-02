// meals のキーは 0 始まりの日(0 = 1日)
export function buildMealsCsv(meals, month, totalDays) {
  const lines = ['日付,カテゴリ,食事,金額,飲み物,飲み物代']
  for (let day = 0; day < totalDays; day++) {
    if (meals[day]) {
      const { category, item, cost, drink } = meals[day]
      lines.push(
        `${month}月${day + 1}日,${category},${item},${cost},${drink?.name ?? ''},${drink?.cost ?? 0}`
      )
    }
  }
  return lines.join('\n')
}
