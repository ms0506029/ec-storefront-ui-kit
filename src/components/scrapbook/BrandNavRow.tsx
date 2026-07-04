'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export interface BrandNavItem {
  id: string
  name: string
  slug: string
  brandColor: string
  brandTextColor: string
}

export interface BrandNavRowProps {
  brands: BrandNavItem[]
}

/**
 * Brand Nav Row
 *
 * 熱門品牌導航列,以品牌配色為底色顯示品牌全名。
 * 右側/下方附帶「全部品牌 →」CTA 連結至 /brands 頁面。
 *
 * 響應式配置:
 * - 手機:品牌 pills 橫滑(從左對齊),CTA 自動換行到下一行置中
 * - 桌機:品牌 pills 與 CTA 同一排居中
 */
export function BrandNavRow({ brands }: BrandNavRowProps) {
  if (brands.length === 0) return null

  return (
    <section className="py-2 sm:py-4 bg-white">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-center md:justify-center gap-1.5 sm:gap-3">
          {/* 品牌 pills 橫向區 */}
          <div className="flex items-center justify-start md:justify-center gap-2 sm:gap-3 overflow-x-auto scrollbar-hide px-4 md:px-0">
            {brands.map((brand) => {
              const isLightBg = isLightColor(brand.brandColor)
              return (
                <Link
                  key={brand.id}
                  href={`/brand/${brand.slug}`}
                  className="inline-flex shrink-0 items-center px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-full font-display text-[11px] sm:text-xs font-semibold tracking-wider transition-all hover:scale-105 hover:shadow-md"
                  style={{
                    backgroundColor: brand.brandColor,
                    color: brand.brandTextColor,
                    border: isLightBg
                      ? `1.5px solid ${brand.brandTextColor}20`
                      : '1.5px solid transparent',
                  }}
                >
                  {brand.name}
                </Link>
              )
            })}
          </div>

          {/* 「全部品牌 →」CTA */}
          <Link
            href="/brands"
            aria-label="查看全部品牌"
            className="inline-flex items-center gap-1 sm:gap-1.5 px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-full
                       font-display text-[11px] sm:text-xs font-semibold tracking-wider self-center
                       border-[1.5px] border-dashed border-[#C89B6D] text-[#2D2926]
                       hover:bg-[#C89B6D] hover:text-white hover:border-solid
                       transition-all hover:scale-105 focus:outline-none
                       focus-visible:ring-2 focus-visible:ring-[#C89B6D]/40"
          >
            全部品牌
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/** 判斷背景色是否為淺色,用於決定是否加邊框 */
function isLightColor(hex: string): boolean {
  const clean = hex.replace('#', '')
  if (clean.length !== 6) return false
  const r = parseInt(clean.substring(0, 2), 16)
  const g = parseInt(clean.substring(2, 4), 16)
  const b = parseInt(clean.substring(4, 6), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.7
}
