# 🍱 自炊シミュレーター

Release type: `site`

一人暮らしを始める人向けの食事費シミュレーター。外食・弁当・自炊の1ヶ月の食費を比較し、自炊で本当に節約できるのかが一目でわかります。

## Status / 現状

- Updated / 更新日: 2026-12-27
- Stage / 段階: A food-cost simulator set up for GitHub Pages; the last app feature was added on 2026-07-04, and there are no test files. / GitHub Pages で公開する設定の食費シミュレーター。アプリの機能追加は 2026-07-04 が最後で、テストファイルは無い。
- Next / 次にやること: Fix CSV export and day counts for months that do not have 30 days, and review open PRs #16, #17 and #18. / 30 日でない月の CSV 出力と日数表示を直し、open の PR #16・#17・#18 を確認する。

## Analysis / 分析

- [Analysis](docs/analysis.md) (Japanese): guidelines for changes, assessment, and improvements / 改修の指針・観点別の評価・改善点
- [Metrics](docs/metrics.csv): weekly commits, pull requests, and issues / 週ごとのコミット・PR・Issue など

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

- ラーメン 1000円
- 牛丼 550円
- カツ丼 1100円
- ピザ 1500円
- ハンバーガーセット 800円

### コンビニ弁当

- 弁当（標準） 600円
- 弁当（プレミアム） 850円
- おにぎりセット 500円
- パスタサラダ 550円

### 自炊

- カレー 200円
- パスタ 250円
- 味噌汁＋ご飯 150円
- 卵かけご飯 120円
- オムレツ定食 300円

### 飲み物

- ペットボトル飲料 180円
- 缶コーヒー 140円
- コンビニコーヒー 120円
- 自宅の麦茶（水筒） 20円

## ライセンス

MIT

## 作者

[@flipslidersand](https://github.com/flipslidersand)
