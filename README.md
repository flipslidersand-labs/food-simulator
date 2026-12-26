# 🍱 自炊シミュレーター

Release type: `site`

一人暮らしを始める人向けの食事費シミュレーター。外食・弁当・自炊の1ヶ月の食費を比較し、自炊で本当に節約できるのかが一目でわかります。

## Status / 現状

- Updated: 2026-12-26
- Stage: Compares food costs, saves each month, and estimates living costs including rent. Published on GitHub Pages. The last feature was added in July 2026.
- Next: Review draft PR #17 (move CI to Node 22) and draft PR #16 (add a changelog). No new features are planned.

- 更新日: 2026-12-26
- 段階: 食費の比較、月ごとの保存、家賃などを含む生活費の計算ができ、GitHub Pages で公開した。機能の追加は 2026年7月が最後。
- 次にやること: CI の Node を 22 に上げる下書き PR #17 と、変更履歴を足す下書き PR #16 を確認する。新機能の予定はない。

## 特徴

- **30日間のシミュレーション** — カレンダー形式で毎日の食事を選択
- **リアルタイム集計** — 合計金額・1日平均・節約額をリアルタイムで表示
- **複数の食事選択肢** — 外食・弁当・自炊それぞれで複数のメニューを用意
- **データ分析** — 食事パターンを可視化、支出額とカテゴリ別分析
- **CSV エクスポート** — 結果をダウンロード可能

## デモ

[🌐 https://flipslidersand-labs.github.io/food-simulator](https://flipslidersand-labs.github.io/food-simulator)

## 使い方

1. カレンダーの各日付をクリック
2. 外食・弁当・自炊から食事を選択
3. 1ヶ月分入力すると、統計が自動計算されます
4. 「CSV にエクスポート」で結果をダウンロード可能

## 開発

### セットアップ

```bash
git clone https://github.com/flipslidersand/food-simulator.git
cd food-simulator
npm install
```

### 開発サーバー起動

```bash
npm run dev
```

ブラウザで `http://localhost:5173` を開く

### ビルド

```bash
npm run build
```

`dist/` に本番用ファイルが生成されます。

### テスト

```bash
npm test
```

Vitest でコンポーネントテストを実行します。

**手動テスト確認項目:**

1. **カレンダー表示**
   - [ ] 30日分のセルが表示される
   - [ ] 月タイトル「7月」が表示される

2. **食事選択**
   - [ ] 日付をクリックすると食事メニューが表示される
   - [ ] 外食・コンビニ弁当・自炊のカテゴリが表示される
   - [ ] メニューをクリックすると食事が選択される
   - [ ] 選択後「×」ボタンで削除できる

3. **統計計算**
   - [ ] 合計金額が表示される
   - [ ] 1日平均が計算される
   - [ ] 入力済み日数が「X / 30」で表示される
   - [ ] 節約額（ラーメン毎日 vs 実際）が計算される
   - [ ] 食事カテゴリ別の割合が表示される

4. **CSV エクスポート**
   - [ ] 「CSV にエクスポート」ボタンをクリック
   - [ ] ファイルがダウンロードされる
   - [ ] ファイル名に日付が含まれる
   - [ ] CSV 内容が正しい形式（日付, カテゴリ, 食事, 金額）

## 技術スタック

- **フレームワーク**: Svelte 5
- **ビルドツール**: Vite
- **デプロイ**: GitHub Pages

## 食事メニュー

### 外食

- ラーメン 900円
- 牛丼 750円
- カツ丼 1000円
- ピザ 1500円
- ハンバーガー 600円

### コンビニ弁当

- 弁当（標準）500円
- 弁当（プレミアム）700円
- おにぎりセット 400円
- パスタサラダ 450円

### 自炊

- カレー 150円
- パスタ 200円
- 味噌汁＋ご飯 100円
- 卵かけご飯 80円
- オムレツ定食 250円

## ライセンス

MIT

## 作者

[@flipslidersand](https://github.com/flipslidersand)
