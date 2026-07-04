'use client'

import { useCartDrawer } from '@/components/Cart/CartDrawer'
import { MegaMenuClient, useMegaMenu } from '@/components/MegaMenu'
import type { MegaMenuData } from '@/components/MegaMenu'
import { useCart } from '@payloadcms/plugin-ecommerce/client/react'
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { BrandDirectoryItem } from '@/lib/shop/types'
import { BrandsMegaMenuPanel } from './BrandsMegaMenuPanel'
import { SearchAutocomplete } from '@/components/SearchAutocomplete'
import { MemberLevelDropdown } from './MemberLevelDropdown'
import { HashtagChips } from './HashtagChips'
import { NotificationBell } from '@/components/Notifications/NotificationBell'

export interface ScrapbookHeaderProps {
  /** 網站名稱 (從後台讀取) */
  siteName?: string
  /** 品牌 Logo (從後台 SiteSettings 讀取) */
  mainLogo?: { url?: string; alt?: string } | null
  /** 導航項目 */
  navItems?: { label: string; href: string }[]
  /** 搜尋框佔位符 */
  searchPlaceholder?: string
  /** Mega Menu 資料 (從後台讀取) */
  megaMenuData?: MegaMenuData | null
  /** 動態分類欄位 (從 Categories collection 生成) */
  categoryMenuColumns?: MegaMenuData['columns'] | null
  /** 頂部資訊條 (從後台 SiteSettings 讀取) */
  headerInfoBar?: { enabled?: boolean; text?: string }
  /** 熱門關鍵字 chips（從 SiteSettings.hotKeywords 讀取） */
  hotKeywords?: { label?: string | null; href?: string | null; id?: string | null }[] | null
  /** 所有 active 品牌(用於桌機 BRANDS 下拉面板) */
  brands?: BrandDirectoryItem[]
  /** 精選品牌 slug 清單(用於 BRANDS 下拉面板的精選品牌區) */
  featuredBrandSlugs?: readonly string[]
  /** Style Wall v1: 是否顯示「穿搭牆」link (flag-conditional, server-side check) */
  styleWallEnabled?: boolean
}

/**
 * Wabi-sabi V2 Header
 *
 * 清爽留白風格：
 * - 頂部公告條（白底 + 品牌色點綴）
 * - 毛玻璃效果 Header (60% 白 + 強模糊)
 * - Logo 真正水平置中
 * - 圓角搜尋框
 * - 漢堡選單按鈕 → Mega Menu overlay
 */
export function ScrapbookHeader({
  siteName = 'Demo Store',
  mainLogo = null,
  navItems = [
    { label: 'MEN', href: '/shop?gender=men' },
    { label: 'WOMEN', href: '/shop?gender=women' },
    { label: 'LIFESTYLE', href: '/shop?gender=lifestyle' },
    { label: 'SALE', href: '/shop?sale=true' },
  ],
  searchPlaceholder = 'Search products...',
  megaMenuData = null,
  categoryMenuColumns = null,
  headerInfoBar,
  hotKeywords,
  brands = [],
  featuredBrandSlugs = [],
  styleWallEnabled = false,
}: ScrapbookHeaderProps) {
  const { cart } = useCart()
  const { openCart } = useCartDrawer()
  const { isOpen, toggle, close } = useMegaMenu()

  // 計算購物車商品數量
  const totalQuantity = useMemo(() => {
    if (!cart || !cart.items || !cart.items.length) return 0
    return cart.items.reduce((quantity, item) => (item.quantity || 0) + quantity, 0)
  }, [cart])

  // ==== BRANDS Mega Menu 狀態與處理 ====
  const [brandsMenuOpen, setBrandsMenuOpen] = useState(false)
  const [supportsHover, setSupportsHover] = useState(true) // SSR 預設 true,hydrate 後更新
  const brandsTriggerRef = useRef<HTMLAnchorElement | null>(null)
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearTimers = useCallback(() => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current)
      openTimerRef.current = null
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }, [])

  const handleBrandsEnter = useCallback(() => {
    if (!supportsHover) return
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    if (brandsMenuOpen) return
    openTimerRef.current = setTimeout(() => {
      setBrandsMenuOpen(true)
    }, 200)
  }, [supportsHover, brandsMenuOpen])

  const handleBrandsLeave = useCallback(() => {
    if (!supportsHover) return
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current)
      openTimerRef.current = null
    }
    closeTimerRef.current = setTimeout(() => {
      setBrandsMenuOpen(false)
    }, 300)
  }, [supportsHover])

  const handleBrandsClose = useCallback(() => {
    clearTimers()
    setBrandsMenuOpen(false)
  }, [clearTimers])

  // 偵測是否支援 hover(觸控裝置停用 hover 行為)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover)')
    setSupportsHover(mq.matches)
    const handler = (e: MediaQueryListEvent) => setSupportsHover(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // 漢堡 MegaMenu 開啟時,強制關閉 BRANDS 面板
  useEffect(() => {
    if (isOpen && brandsMenuOpen) {
      clearTimers()
      setBrandsMenuOpen(false)
    }
  }, [isOpen, brandsMenuOpen, clearTimers])

  // 元件卸載時清理 timer
  useEffect(() => {
    return () => {
      clearTimers()
    }
  }, [clearTimers])

  const showBrandsPanel = supportsHover && brands.length > 0

  return (
    <>
      {/* sticky 釘住點下移到瀏海安全區之下（iOS App）；網頁端 env()=0 等同 top:0 */}
      <header className="sticky z-50 w-full" style={{ top: 'env(safe-area-inset-top, 0px)' }}>
        {/* 資訊條 - 從後台 SiteSettings 讀取 */}
        {headerInfoBar?.enabled !== false && headerInfoBar?.text && (
          <div className="w-full bg-white border-b border-[#E8E4E0] text-center py-2.5 px-4">
            <span className="inline-flex items-center gap-3 font-display text-xs tracking-widest text-[#2D2926]">
              <span className="text-[#C89B6D]">——</span>
              {headerInfoBar.text}
              <span className="text-[#C89B6D]">——</span>
            </span>
          </div>
        )}

        {/* 主 Header 列 - Wabi-sabi V2 毛玻璃效果 60% 白 + 強模糊 */}
        <div className="bg-white/60 backdrop-blur-lg border-b border-[#E8E4E0]">
          {/* 主 Header 列 — 手機: ☰ + 完整 Logo / 桌面: ☰+搜尋 + Logo + 圖標群 */}
          <div className="container flex items-center justify-between h-14 md:h-20">
            {/* 左欄：漢堡選單 + 搜尋框(桌面) — md:w-[220px] 與右欄等寬確保 Logo 置中 */}
            <div className="flex-shrink-0 flex items-center gap-2 md:gap-3 md:w-[220px]">
              <button
                onClick={toggle}
                aria-label={isOpen ? '關閉選單' : '開啟選單'}
                aria-expanded={isOpen}
                className="relative p-2 hover:bg-[#FAFAFA] rounded-full transition-all duration-200 group flex-shrink-0"
              >
                {isOpen ? (
                  <X className="w-5 h-5 text-[#2D2926] group-hover:text-[#C89B6D] transition-colors" strokeWidth={1.5} />
                ) : (
                  <Menu className="w-5 h-5 text-[#9A9590] group-hover:text-[#C89B6D] transition-colors" strokeWidth={1.5} />
                )}
              </button>

              {/* 搜尋框 — 僅桌面顯示 */}
              <div className="relative hidden md:block w-full">
                <SearchAutocomplete placeholder={searchPlaceholder} variant="desktop" />
              </div>
            </div>

            {/* 中欄：Logo — 手機完整顯示（不截斷），桌面居中 */}
            <div className="flex-1 min-w-0 flex justify-center">
              <Link href="/" className="inline-flex items-center gap-2">
                {mainLogo?.url && (
                  <Image
                    src={mainLogo.url}
                    alt={mainLogo.alt || siteName || 'Logo'}
                    width={36}
                    height={36}
                    className="h-8 w-auto md:h-9 flex-shrink-0"
                  />
                )}
                <h1 className="font-display text-xl md:text-3xl font-bold text-[#C89B6D] tracking-wide whitespace-nowrap">
                  {siteName}
                </h1>
              </Link>
            </div>

            {/* 右欄：僅桌面顯示圖標 — md:w-[220px] 與左欄等寬確保 Logo 置中 */}
            <div className="flex-shrink-0 hidden md:flex items-center gap-4 md:w-[220px] justify-end">
              <Link
                href="/account/wishlist"
                aria-label="願望清單"
                className="relative p-2 hover:bg-[#FAFAFA] rounded-full transition-all duration-200 group"
              >
                <Heart className="w-5 h-5 text-[#9A9590] group-hover:text-[#C89B6D] transition-colors" strokeWidth={1.5} />
              </Link>

              {/* 通用通知鈴鐺（登入即顯示；訂單/物流/補貨/點數/穿搭牆通知） */}
              <NotificationBell />

              {/* P2-11: 會員等級 dropdown 取代純圖示 */}
              <MemberLevelDropdown />

              <button
                onClick={openCart}
                aria-label="購物車"
                className="relative p-2 hover:bg-[#FAFAFA] rounded-full transition-all duration-200 group"
              >
                <ShoppingBag className="w-5 h-5 text-[#9A9590] group-hover:text-[#C89B6D] transition-colors" strokeWidth={1.5} />
                {totalQuantity > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 flex items-center justify-center text-[10px] font-bold text-white bg-[#C89B6D] rounded-full">
                    {totalQuantity > 99 ? '99+' : totalQuantity}
                  </span>
                )}
              </button>
            </div>

            {/* 右欄（手機）：通知鈴鐺 — 與左側漢堡等寬保持 Logo 居中；未登入時鈴鐺隱藏自然回到佔位 */}
            <div className="flex-shrink-0 w-10 md:hidden flex items-center justify-end">
              <NotificationBell />
            </div>
          </div>

          {/* 手機搜尋框 — Header 下方，一眼可見 */}
          <div className="md:hidden px-4 pb-3">
            <SearchAutocomplete placeholder="搜尋商品..." variant="mobile" />
          </div>

          {/* 熱門 hashtag chips — 從 SiteSettings.hotKeywords 後台配置 */}
          <HashtagChips tags={hotKeywords} />

          {/* 導航列 */}
          <nav className="hidden md:block pb-3 -mt-1 relative">
            <ul className="container flex items-center justify-center gap-8">
              {navItems.map((item) => (
                <Fragment key={item.href}>
                  {/* BRANDS 插入點:位於 SALE 前 */}
                  {item.label === 'SALE' && (
                    <li
                      onMouseEnter={handleBrandsEnter}
                      onMouseLeave={handleBrandsLeave}
                    >
                      <Link
                        ref={brandsTriggerRef}
                        href="/brands"
                        aria-haspopup={showBrandsPanel ? 'true' : undefined}
                        aria-expanded={showBrandsPanel ? brandsMenuOpen : undefined}
                        aria-controls={showBrandsPanel ? 'brands-mega-panel' : undefined}
                        className="font-display text-xs font-medium tracking-widest pb-1 border-b-2 border-transparent transition-all duration-200 text-[#9A9590] hover:text-[#C89B6D] hover:border-[#C89B6D] focus:outline-none focus-visible:text-[#C89B6D] focus-visible:border-[#C89B6D]"
                      >
                        BRANDS
                      </Link>
                    </li>
                  )}
                  <li>
                    <Link
                      href={item.href}
                      className={`font-display text-xs font-medium tracking-widest pb-1 border-b-2 transition-all duration-200 ${
                        item.label === 'SALE'
                          ? 'text-[#BF6B63] border-[#BF6B63]'
                          : 'text-[#9A9590] border-transparent hover:text-[#C89B6D] hover:border-[#C89B6D]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                </Fragment>
              ))}
              {/* Style Wall v1: 穿搭牆 entry (flag-conditional, includes admin bypass via server) */}
              {styleWallEnabled && (
                <li key="style-wall">
                  <Link
                    href="/style-wall"
                    className="font-display text-xs font-medium tracking-widest pb-1 border-b-2 border-transparent transition-all duration-200 text-[#C89B6D] hover:border-[#C89B6D]"
                  >
                    穿搭牆
                  </Link>
                </li>
              )}
            </ul>

            {/* BRANDS Mega Menu 下拉面板 — 僅桌機 hover 裝置渲染 */}
            {showBrandsPanel && (
              <BrandsMegaMenuPanel
                brands={brands}
                featuredBrandSlugs={featuredBrandSlugs}
                isOpen={brandsMenuOpen}
                onMouseEnter={handleBrandsEnter}
                onMouseLeave={handleBrandsLeave}
                onClose={handleBrandsClose}
                triggerRef={brandsTriggerRef}
              />
            )}
          </nav>
        </div>
      </header>

      {/* Mega Menu Overlay */}
      <MegaMenuClient data={megaMenuData} categoryColumns={categoryMenuColumns} isOpen={isOpen} onClose={close} />
    </>
  )
}
