# NestCode Studio Recruit LP

架空の小規模IT企業 / Web制作会社「NestCode Studio」の採用LPサンプルです。

未経験から若手エンジニア、Web制作やアプリ開発に興味がある人へ向けて、会社の雰囲気、働き方、募集職種、成長環境、応募導線をまとめた静的サイトとして制作しています。

## Preview

ブラウザで `index.html` を開くとLPを確認できます。

デザイン比較は `patterns.html` から確認できます。

## Design Patterns

- Standard Clean
- Warm Human
- Editorial Minimal
- Dark Product

`index.html?theme=warm` のようにURLパラメータでテーマCSSを切り替えます。

## Files

```text
.
├── index.html
├── style.css
├── script.js
├── design-warm.css
├── design-minimal.css
├── design-dark.css
└── patterns.html
```

## Features

- スマホファーストのレスポンシブLP
- 画像素材なしの抽象ビジュアル / プレースホルダー表現
- 採用LP向けの実案件に近い情報設計
- Hero / Message / Work Style / Jobs / Growth Path / Requirements / FAQ / Final CTA
- FAQ開閉
- スムーススクロール
- CTAクリック反応
- スクロール表示演出

## Notes

画像は使用していません。`image-placeholder`、`team-placeholder`、`project-placeholder` などのclassを使っているため、後から実画像へ差し替えやすい構造です。
