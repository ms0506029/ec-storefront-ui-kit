# EC Storefront UI Kit — Production Module
# EC ストアフロント UI キット（本番モジュール）

日本向けファッション EC のストアフロントを構成する React コンポーネント群。手描き風「Sketch / Scrapbook」デザインシステムを土台に、ヒーローカルーセル・ランキング・ブランドナビ・クーポン・トラストバッジなどを**再利用可能なコンポーネント**として実装。
構成日式時尚電商店面的 React 元件庫。以手繪風「Sketch / Scrapbook」設計系統為底，把 輪播・排行・品牌導覽・優惠券・信任徽章 等做成**可重用元件**。

> **職種の目安 / 適合職缺**：Frontend Engineer、UI/UX、デザインシステム、フルスタック（React / Next.js）。

---

## About this repo / 關於本倉庫
本番 EC から抽出した**読み取り専用のコンポーネント展示**。内部 `@/...` import は親アプリで解決するため単体実行はできません。**店舗名・ブランド名・顧客データは削除／ダミー化**し、画像は Unsplash のプレースホルダーを使用。
從本番電商抽取的**唯讀元件展示**。內部 `@/...` import 於母專案解析，非可獨立執行。**店名・品牌名・客戶資料已移除／改成示範值**，圖片用 Unsplash 佔位。

## What's inside / 內容
一貫したデザイン言語でストアフロント一式を構築できるコンポーネント・ライブラリ。
一套能拼出完整店面的元件庫，具有一致的設計語言。

## Highlights / 亮點
- **デザインシステムの土台**：`SketchButton` / `SketchInput` / `SketchCard` など手描き風プリミティブで、ブランドの世界観を統一。
  （設計系統底層：手繪風原子元件，統一品牌調性。）
- **ストアフロント section 群**：`HeroCarousel`・`RankingSection`・`NewItemsSection`・`BrandNavRow`／`BrandsMegaMenuPanel`・`NewsSection(V2)`・`InformationSection`・`IconsNav`。
- **コマース対応コンポーネント**：`ProductCard`＋`CardLikeButton`、`CouponGrid`、`PromoBadgeRow`／`TrustBadges`、`MemberLevelDropdown`。
- **横断状態は Context で**：`SitewidePromoContext` でサイト全体のプロモーションを一元管理し、各カードへ配信。
- **型安全・合成可能**：TypeScript で props を型定義し、組み合わせて section を構築。

## Tech stack / 技術棧
`React 19` · `TypeScript` · `Tailwind CSS` · `Next.js (App Router)`

## Code map (excerpt) / 檔案導覽（節錄）
| File | Responsibility / 役割・職責 |
|------|------------------------------|
| `SketchButton.tsx` · `SketchInput.tsx` · `SketchCard.tsx` | 手描き風デザインシステムの基本要素 / 手繪風設計系統原子元件 |
| `HeroCarousel.tsx` · `HeroSection.tsx` | トップのヒーロー / 首屏主視覺 |
| `RankingSection.tsx` · `NewItemsSection.tsx` | ランキング・新着 / 排行・新品 |
| `BrandNavRow.tsx` · `BrandsMegaMenuPanel.tsx` | ブランドナビ・メガメニュー / 品牌導覽・大型選單 |
| `ProductCard.tsx` · `CardLikeButton.tsx` · `ScrapbookCardBadges.tsx` | 商品カードとインタラクション / 商品卡與互動 |
| `CouponGrid.tsx` · `PromoBadgeRow.tsx` · `SitewidePromoContext.tsx` | クーポン・プロモ・横断状態 / 優惠券・促銷・全站狀態 |
| `TrustBadges.tsx` · `MemberLevelDropdown.tsx` · `IconsNav.tsx` | 信頼バッジ・会員・ナビ / 信任徽章・會員・導覽 |

*(全 25 コンポーネント / 共 25 個元件)*

---
*Extracted and sanitized for portfolio use. Store name, brand names and customer data removed or replaced with demo values; images are Unsplash placeholders. / 為作品集用途抽取並去敏感化，店名・品牌名・客戶資料已移除或改為示範值，圖片為 Unsplash 佔位。*
