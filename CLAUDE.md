# filonnail-ai-portal

## 役割・位置づけ

**市場調査・外部リサーチ用AIツール（Next.js 14 + Claude API）**

- 目的：管理者が行う市場調査・競合分析・コンテンツ生成
- 使用者：管理者のみ（スタッフは使用しない）
- 主な機能：
  - SNS投稿文生成
  - 口コミ分析・レポート
  - HPBクーポン文案作成
  - 採用文章生成
- 移行方針：
  - 管理者向け業務機能はsoin-staff-portalに段階的に吸収していく
  - 市場調査・外部リサーチ系の機能はこのポータルに残す
- 関連：filon-nail-area-tool（出店判断支援）と補完関係

## 概要
AI業務ツール集。管理者専用の市場調査・コンテンツ生成ポータル。

## スタック
Next.js 14 + Claude API（claude-sonnet-4-20250514）

## ローカル起動
```bash
npm run dev
```

## 注意事項
- Claude APIのモデル指定は `claude-sonnet-4-20250514`
- 管理者専用（スタッフには公開しない）

## 関連プロジェクト
- filon-nail-area-tool（出店判断支援）
- soin-staff-portal（管理者機能の移行先）
