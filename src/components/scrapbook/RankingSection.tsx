'use client'

import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/utilities/cn'
import { useTrackEvent } from '@/hooks/useTrackEvent'
import { ScrapbookCardBadges } from './ScrapbookCardBadges'
import { CardLikeButton } from './CardLikeButton'

export interface RankingItem {
  id: string
  rank: number
  title: string
  brand?: string
  /** brand 文件 id（供 badge 套用 excludedBrandIds 過濾） */
  brandId?: string
  /** overprint 等日本國內配送商品（供 badge 顯示「多件折扣」對齊 /shop） */
  requiresJapanDomesticShipping?: boolean
  price: number
  originalPrice?: number
  isOnSale?: boolean
  discountPercent?: number
  image: string
  href: string
  isPinned?: boolean
  pinnedLabel?: string
}

export interface RankingSectionProps {
  title?: string
  subtitle?: string
  items: RankingItem[]
  viewAllHref?: string
  viewAllText?: string
  showRankNumber?: boolean
  showPrice?: boolean
  cardStyle?: 'scrapbook' | 'minimal' | 'magazine'
  /** 最多顯示幾筆（首頁區塊預設 10；完整頁可傳 100） */
  limit?: number
  /** 是否顯示「VIEW ALL」按鈕（完整頁本身就是全部，設 false 隱藏） */
  showViewAll?: boolean
  /** 設定後，點擊商品卡會發 japan_ranking_click 埋點（surface/period 寫進 metadata） */
  clickTracking?: { surface: 'home_block' | 'full_page'; period: 'daily' | 'weekly' }
}

/**
 * Ranking Section - 支援 3 種卡片風格
 *
 * scrapbook: Daytona Park 風格（預設）
 * minimal: 簡約現代，無陰影、細邊框
 * magazine: 雜誌風格，首位大圖
 */
export function RankingSection({
  title = 'RANKING',
  subtitle = '毎日更新！いま売れているアイテム',
  items,
  viewAllHref = '/ranking',
  viewAllText = 'VIEW ALL',
  showRankNumber = true,
  showPrice = true,
  cardStyle = 'scrapbook',
  limit = 10,
  showViewAll = true,
  clickTracking,
}: RankingSectionProps) {
  const trackEvent = useTrackEvent()
  const onItemClick = clickTracking
    ? (item: RankingItem, rank: number) =>
        trackEvent('japan_ranking_click', {
          productId: item.id,
          brandId: item.brandId,
          metadata: { surface: clickTracking.surface, period: clickTracking.period, rank },
        })
    : undefined
  return (
    <section className="py-8 md:py-10 bg-white border-t border-[#E8E4E0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* 標題 */}
        <div className="text-center mb-6">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-[#2D2926] tracking-wider">
            {title}
          </h2>
          <p className="text-sm text-[#9A9590] mt-1.5">{subtitle}</p>
        </div>

        {/* 依照 cardStyle 渲染不同的網格 */}
        {cardStyle === 'magazine' ? (
          <MagazineGrid
            items={items}
            showRankNumber={showRankNumber}
            showPrice={showPrice}
            onItemClick={onItemClick}
          />
        ) : (
          <StandardGrid
            items={items}
            showRankNumber={showRankNumber}
            showPrice={showPrice}
            isMinimal={cardStyle === 'minimal'}
            limit={limit}
            onItemClick={onItemClick}
          />
        )}

        {/* 查看全部 */}
        {showViewAll && (
          <div className="text-center mt-8">
            <Link
              href={viewAllHref}
              className="inline-flex items-center gap-2 px-8 py-3 border border-[#E8E4E0] rounded-full text-sm font-display font-medium text-[#9A9590] hover:border-[#C89B6D] hover:text-[#C89B6D] transition-colors min-h-[44px]"
            >
              {viewAllText}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

/* ========== Standard Grid (scrapbook / minimal) ========== */

function StandardGrid({
  items,
  showRankNumber,
  showPrice,
  isMinimal,
  limit = 10,
  onItemClick,
}: {
  items: RankingItem[]
  showRankNumber: boolean
  showPrice: boolean
  isMinimal: boolean
  limit?: number
  onItemClick?: (item: RankingItem, rank: number) => void
}) {
  return (
    <div className="grid grid-cols-3 md:grid-cols-5 gap-x-2 sm:gap-x-3 md:gap-x-4 gap-y-5 sm:gap-y-6">
      {items.slice(0, limit).map((item, index) => (
        <Link
          key={item.id}
          href={item.href}
          className="group block"
          onClick={() => onItemClick?.(item, index + 1)}
        >
          {/* 圖片容器 */}
          <div
            className={cn(
              'relative aspect-[5/6] overflow-hidden bg-[#FAFAFA]',
              isMinimal ? 'rounded-md border border-[#E8E4E0]' : 'rounded-lg',
            )}
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw"
              quality={75}
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />

            {/* 置頂標籤 */}
            {item.isPinned && item.pinnedLabel && (
              <div className="absolute top-2 left-2 z-20 px-2 py-0.5 bg-[#C89B6D] text-white text-[11px] font-bold tracking-wider rounded">
                {item.pinnedLabel}
              </div>
            )}

            {/* 排名徽章 */}
            {showRankNumber && !item.isPinned && (
              <div
                className={cn(
                  'absolute top-2 left-2 z-10 w-6 h-6 rounded flex items-center justify-center font-display font-bold text-xs text-white',
                  index === 0 ? 'bg-[#C89B6D]' : index < 3 ? 'bg-[#9A9590]' : 'bg-[#B8B3AE]',
                )}
              >
                {index + 1}
              </div>
            )}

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
            {item.brand && <p className="text-[10px] sm:text-[11px] text-[#9A9590] truncate">{item.brand}</p>}
            <h3 className="text-[11px] sm:text-xs text-[#2D2926] line-clamp-2 mt-0.5 leading-tight sm:leading-relaxed group-hover:text-[#C89B6D] transition-colors">
              {item.title}
            </h3>

            {/* 價格（flex-wrap 讓 OFF 在窄卡可換行不被切斷） */}
            {showPrice && (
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
            )}
          </div>
        </Link>
      ))}
    </div>
  )
}

/* ========== Magazine Grid ========== */

function MagazineGrid({
  items,
  showRankNumber,
  showPrice,
  onItemClick,
}: {
  items: RankingItem[]
  showRankNumber: boolean
  showPrice: boolean
  onItemClick?: (item: RankingItem, rank: number) => void
}) {
  const hero = items[0]
  const rest = items.slice(1, 10)

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {/* Hero: 第 1 名大圖，佔 2 cols */}
      {hero && (
        <Link
          href={hero.href}
          className="group col-span-2 row-span-2 block relative overflow-hidden rounded-lg bg-[#FAFAFA]"
          onClick={() => onItemClick?.(hero, 1)}
        >
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={hero.image}
              alt={hero.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              quality={75}
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />

            {/* 大型排名浮水印 */}
            {showRankNumber && (
              <div className="absolute top-4 left-4 z-10 font-display font-black text-7xl text-white/30 leading-none">
                1
              </div>
            )}

            {/* 置頂標籤 */}
            {hero.isPinned && hero.pinnedLabel && (
              <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-[#C89B6D] text-white text-xs font-bold tracking-wider rounded">
                {hero.pinnedLabel}
              </div>
            )}

            {/* 底部漸層資訊 */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 pt-12">
              {hero.brand && (
                <p className="text-xs text-white/80 mb-1">{hero.brand}</p>
              )}
              <h3 className="text-base font-display font-bold text-white line-clamp-2">
                {hero.title}
              </h3>
              {showPrice && (
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-display font-bold text-lg text-white">
                    NT${Math.round(hero.price).toLocaleString()}
                  </span>
                  {hero.isOnSale && hero.discountPercent && (
                    <span className="text-xs font-bold text-red-300">
                      {hero.discountPercent}%OFF
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </Link>
      )}

      {/* 其餘商品 */}
      {rest.map((item, index) => (
        <Link
          key={item.id}
          href={item.href}
          className="group block"
          onClick={() => onItemClick?.(item, index + 2)}
        >
          <div className="relative aspect-[5/6] overflow-hidden rounded-lg bg-[#FAFAFA]">
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              quality={75}
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />

            {/* 排名浮水印 */}
            {showRankNumber && (
              <div className="absolute top-2 left-2 z-10 font-display font-black text-3xl text-white/40 leading-none">
                {index + 2}
              </div>
            )}

            {/* 收藏按鈕 */}
            <CardLikeButton productId={item.id} />
          </div>
          <div className="mt-1.5">
            {item.brand && <p className="text-[10px] sm:text-[11px] text-[#9A9590] truncate">{item.brand}</p>}
            <h3 className="text-[11px] sm:text-xs text-[#2D2926] line-clamp-2 mt-0.5 leading-tight sm:leading-relaxed group-hover:text-[#C89B6D] transition-colors">
              {item.title}
            </h3>
            {showPrice && (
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
            )}
          </div>
        </Link>
      ))}
    </div>
  )
}
