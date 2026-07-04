'use client'

import { useEffect, useMemo, type RefObject } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { BrandDirectoryItem } from '@/lib/shop/types'
import { groupByFirstLetter } from '@/lib/brands/group-by-letter'

interface BrandsMegaMenuPanelProps {
  brands: BrandDirectoryItem[]
  featuredBrandSlugs: readonly string[]
  isOpen: boolean
  onMouseEnter: () => void
  onMouseLeave: () => void
  onClose: () => void
  triggerRef: RefObject<HTMLAnchorElement | null>
}

const ALL_LETTERS: readonly string[] = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
  '#',
]

/** 判斷背景色是否為淺色,用於決定是否加邊框(與 BrandNavRow 共用邏輯) */
function isLightColor(hex: string): boolean {
  const clean = hex.replace('#', '')
  if (clean.length !== 6) return false
  const r = parseInt(clean.substring(0, 2), 16)
  const g = parseInt(clean.substring(2, 4), 16)
  const b = parseInt(clean.substring(4, 6), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.7
}

/**
 * 桌機專屬 BRANDS Mega Menu 下拉面板
 *
 * ARIA Disclosure widget(非 Modal):
 * - 無 focus trap(disclosure 不需要)
 * - ESC 關閉 + 焦點返回觸發器
 * - Tab 可自然流出面板到下一個 Header 元素
 *
 * 面板一律預掛載(用 opacity + visibility 隱藏),避免首次 hover 時的
 * 佈局抖動與圖片解碼延遲。觸控裝置 fallback 由父層 ScrapbookHeader 處理,
 * 此元件本身不偵測觸控。
 */
export function BrandsMegaMenuPanel({
  brands,
  featuredBrandSlugs,
  isOpen,
  onMouseEnter,
  onMouseLeave,
  onClose,
  triggerRef,
}: BrandsMegaMenuPanelProps) {
  // 以字母分組(用於判斷哪些字母有品牌)
  const grouped = useMemo(() => groupByFirstLetter(brands), [brands])

  // 依 slug 順序解析精選品牌(保留使用者策展順序)
  const featuredBrands = useMemo(
    () =>
      featuredBrandSlugs
        .map((slug) => brands.find((b) => b.slug === slug))
        .filter((b): b is BrandDirectoryItem => Boolean(b)),
    [brands, featuredBrandSlugs],
  )

  // ESC 關閉 + 焦點返回觸發器
  useEffect(() => {
    if (!isOpen) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [isOpen, onClose, triggerRef])

  return (
    <div
      id="brands-mega-panel"
      role="region"
      aria-label="品牌選單"
      aria-hidden={!isOpen}
      style={{ zIndex: 45 }}
      className={`absolute left-0 right-0 top-full bg-white border-t border-[#E8E4E0]
                  shadow-[0_12px_32px_rgba(45,41,38,0.1)]
                  transition-all duration-200 ease-out
                  ${
                    isOpen
                      ? 'opacity-100 translate-y-0 visible pointer-events-auto'
                      : 'opacity-0 -translate-y-2 invisible pointer-events-none'
                  }`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="container max-w-6xl py-8">
        {/* 精選品牌 */}
        {featuredBrands.length > 0 && (
          <div className="mb-6">
            <h3 className="font-display text-xs font-semibold tracking-widest text-[#2D2926] mb-3 uppercase">
              精選品牌
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              {featuredBrands.map((brand) => {
                const bg = brand.brandColor || '#2D2926'
                const text = brand.brandTextColor || '#FFFFFF'
                const light = isLightColor(bg)
                return (
                  <Link
                    key={brand.id}
                    href={`/brand/${brand.slug}`}
                    onClick={onClose}
                    tabIndex={isOpen ? 0 : -1}
                    className="inline-flex items-center px-5 py-2.5 rounded-full
                               font-display text-xs font-semibold tracking-wider
                               transition-all hover:scale-105 hover:shadow-md
                               focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B6D]/40"
                    style={{
                      backgroundColor: bg,
                      color: text,
                      border: light ? `1.5px solid ${text}20` : '1.5px solid transparent',
                    }}
                  >
                    {brand.name}
                  </Link>
                )
              })}
            </div>
          </div>
        )}

        {featuredBrands.length > 0 && <div className="h-px bg-[#E8E4E0] mb-6" />}

        {/* A-Z 字母索引 */}
        <div className="mb-6">
          <h3 className="font-display text-xs font-semibold tracking-widest text-[#2D2926] mb-3 uppercase">
            依字母瀏覽
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {ALL_LETTERS.map((letter) => {
              const count = grouped.get(letter)?.length ?? 0
              const hasBrands = count > 0
              return hasBrands ? (
                <Link
                  key={letter}
                  href={`/brands#brand-group-${letter}`}
                  onClick={onClose}
                  tabIndex={isOpen ? 0 : -1}
                  aria-label={`前往字母 ${letter} 的品牌(${count} 個)`}
                  className="w-8 h-8 flex items-center justify-center rounded-full
                             text-sm font-display font-semibold text-[#2D2926]
                             hover:bg-[#C89B6D] hover:text-white transition-colors
                             focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B6D]"
                >
                  {letter}
                </Link>
              ) : (
                <span
                  key={letter}
                  aria-disabled="true"
                  className="w-8 h-8 flex items-center justify-center rounded-full
                             text-sm font-display font-semibold text-[#C7C2BC] cursor-not-allowed"
                >
                  {letter}
                </span>
              )
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-2">
          <Link
            href="/brands"
            onClick={onClose}
            tabIndex={isOpen ? 0 : -1}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full
                       bg-[#C89B6D] text-white font-display text-sm font-semibold
                       tracking-wider hover:bg-[#B88A5C] transition-colors
                       focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B6D]/40"
          >
            查看完整品牌目錄 ({brands.length})
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}
