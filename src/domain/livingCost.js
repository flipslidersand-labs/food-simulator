// 1ヶ月の生活費の計算
export function livingCost({ rent, foodCost, mealsPerDay, utilities, internet, misc }) {
  const monthlyFood = foodCost * mealsPerDay
  const items = [
    { name: '家賃', value: rent, color: '#845ef7' },
    { name: '食費', value: monthlyFood, color: '#51cf66' },
    { name: '光熱費（電気・ガス・水道）', value: Number(utilities || 0), color: '#ffd43b' },
    { name: '通信費（スマホ＋ネット）', value: Number(internet || 0), color: '#74c0fc' },
    { name: '日用品・その他', value: Number(misc || 0), color: '#ff922b' },
  ]
  return { monthlyFood, items, total: items.reduce((sum, i) => sum + i.value, 0) }
}
