'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ScrapbookCardBadges } from './ScrapbookCardBadges'
import { CardLikeButton } from './CardLikeButton'

export interface NewItem {
  id: string
  title: string
  brand?: string
  /** brand 文件 id（供 badge 套用 excludedBrandIds 過濾，例如 overprint 不顯示滿額階梯） */
  brandId?: string
  /** overprint 等日本國內配送商品（供 badge 顯示「多件折扣」對齊 /shop） */
  requiresJapanDomesticShipping?: boolean
  price: number
  originalPrice?: number
  isOnSale?: boolean
  discountPercent?: number
  image: string
  href: string
}

export interface NewItemsSectionProps {
  /** 區塊標題 */
  title?: string
  /** 副標題 */
  subtitle?: string
  /** 新品列表（顯示 5 項） */
  items: NewItem[]
  /** 查看全部連結 */
  viewAllHref?: string
}

/**
 * New Items Section - Daytona Park 風格
 *
 * 新品上架區塊
 * - 5 個商品（單列）
 * - 圖片比例 5:6（直向，與 RANKING 一致）
 * - 緊湊卡片設計
 */
export function NewItemsSection({
  title = 'NEW ITEMS',
  subtitle = '新着アイテム',
  items,
  viewAllHref = '/shop/new',
}: NewItemsSectionProps) {
  return (
    <section className="py-10 md:py-14 bg-white border-t border-[#E8E4E0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* 標題 */}
        <div className="text-center mb-8">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-[#2D2926] tracking-wider">
            {title}
          </h2>
          <p className="text-sm text-[#9A9590] mt-1.5">{subtitle}</p>
        </div>

        {/* 商品網格 - 5 列 */}
        <div className="grid grid-cols-3 md:grid-cols-5 gap-x-2 sm:gap-x-3 md:gap-x-4 gap-y-5 sm:gap-y-6">
          {items.slice(0, 5).map((item) => (
            <Link key={item.id} href={item.href} className="group block">
              {/* 圖片容器 - 5:6 比例 */}
              <div className="relative aspect-[5/6] overflow-hidden rounded-lg bg-[#FAFAFA]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw"
                  quality={75}
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* 收藏按鈕（手機 always visible） */}
                <CardLikeButton productId={item.id} />

                {/* 標籤群（SALE + 全站促銷） */}
                <ScrapbookCardBadges
                  isOnSale={item.isOnSale}
                  brandId={item.brandId}
                  requiresJapanDomesticShipping={item.requiresJapanDomesticShipping}
                />
              </div>

              {/* 商品資訊 */}
              <div className="mt-1.5">
                {item.brand && (
                  <p className="text-[10px] sm:text-[11px] text-[#9A9590] truncate">{item.brand}</p>
                )}
                <h3 className="text-[11px] sm:text-xs text-[#2D2926] line-clamp-2 mt-0.5 leading-tight sm:leading-relaxed group-hover:text-[#C89B6D] transition-colors">
                  {item.title}
                </h3>

                {/* 價格（flex-wrap 讓 OFF 在窄卡可換行不被切斷） */}
                <div className="flex flex-wrap items-baseline gap-x-1 gap-y-0 mt-1">
                  <span className={`font-display font-bold text-[12px] sm:text-sm whitespace-nowrap ${item.isOnSale ? 'text-[#dc2626]' : 'text-[#2D2926]'}`}>
                    NT${Math.round(item.price).toLocaleString()}
                  </span>
                  {item.isOnSale && item.discountPercent && (
                    <span className="text-[10px] sm:text-[11px] font-bold text-[#dc2626] whitespace-nowrap">
                      {item.discountPercent}%OFF
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* 查看全部 */}
        <div className="text-center mt-10">
          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-2 px-8 py-3 border border-[#E8E4E0] rounded-full text-sm font-display font-medium text-[#9A9590] hover:border-[#C89B6D] hover:text-[#C89B6D] transition-colors"
          >
            VIEW ALL
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
