'use client'

import { useSitewidePromo } from './SitewidePromoContext'

interface ScrapbookCardBadgesProps {
  readonly isOnSale?: boolean
  /**
   * 當前商品的 brand id；提供時，會把 fixedTiers / conditionalPercentOffs /
   * conditionalFreeShippings 內 `excludedBrandIds` 命中的階梯過濾掉，避免在
   * 排除品牌（例如 overprint）的卡片上秀不適用的徽章。
   *
   * 與 /shop ProductCardBadges 對齊（src/components/shop/ProductCard/index.tsx）。
   */
  readonly brandId?: string
  /** overprint 等日本國內配送商品：顯示「多件折扣」徽章 */
  readonly requiresJapanDomesticShipping?: boolean
}

export function ScrapbookCardBadges({
  isOnSale,
  brandId,
  requiresJapanDomesticShipping,
}: ScrapbookCardBadgesProps) {
  const promoCtx = useSitewidePromo()

  // Group A — 滿額階梯（依當前 brand 過濾）
  const allFixedTiers = promoCtx?.fixedTiers ?? []
  const fixedTiers = brandId
    ? allFixedTiers.filter((t) => !t.excludedBrandIds.includes(brandId))
    : allFixedTiers

  // Group B — 整單百分比（沒帶條件，全店適用）
  const percentOff = promoCtx?.wholeCartPercentOff ?? null

  // Group B' — 帶條件的整單%折扣（依 brand 過濾）
  const conditionalPercentOffs = (promoCtx?.conditionalPercentOffs ?? []).filter(
    (p) => !(brandId && p.excludedBrandIds.includes(brandId)),
  )

  // Group C — 免運（unconditional 或 conditional 命中）
  const hasUnconditionalFreeShip = promoCtx?.hasFreeShipping === true
  const conditionalFreeShippings = promoCtx?.conditionalFreeShippings ?? []
  const matchedConditionalFreeShip = brandId
    ? conditionalFreeShippings.find((p) => !p.excludedBrandIds.includes(brandId))
    : conditionalFreeShippings[0]
  const hasFreeShip = hasUnconditionalFreeShip || Boolean(matchedConditionalFreeShip)

  const badges: Array<{ key: string; label: string; color: string; dashed?: boolean }> = []

  if (isOnSale) badges.push({ key: 'sale', label: 'SALE', color: '#dc2626' })

  // overprint 多件折扣（與 /shop 對齊：只 requiresJapanDomesticShipping=true 顯示）
  if (requiresJapanDomesticShipping) {
    badges.push({ key: 'op-multibuy', label: '多件折扣', color: '#0ea5e9' })
  }

  if (fixedTiers.length > 0) {
    const bestTierValue = fixedTiers.reduce((max, t) => (t.value > max ? t.value : max), 0)
    badges.push({
      key: 'tier',
      label: `最高折$${bestTierValue.toLocaleString()}`,
      color: '#ea580c',
    })
  }
  if (percentOff) {
    badges.push({
      key: 'percent',
      label: `整單 ${percentOff.value}% off`,
      color: '#7c3aed',
    })
  }
  for (const promo of conditionalPercentOffs) {
    const qtyLabel = promo.minQuantity > 0 ? `任 ${promo.minQuantity} 件` : ''
    const label = qtyLabel ? `${qtyLabel}再 ${promo.value}% off` : `整單再 ${promo.value}% off`
    badges.push({
      key: `cond-pct-${promo.id}`,
      label,
      color: '#0d9488',
    })
  }
  if (hasFreeShip) {
    badges.push({
      key: 'ship',
      label: '單件免運中',
      color: '#16a34a',
      dashed: true,
    })
  }

  if (badges.length === 0) return null

  // mobile 用極窄 padding 避免在 3 col 卡內擠爆（mobile 卡寬 ~95-125px）
  // 多標時 mobile 改為水平排列（flex-row）反而比直排更省高度
  const sizeCls = badges.length > 1
    ? 'px-1 py-px text-[10px] sm:px-1.5 sm:py-0.5 sm:text-[11px] tracking-normal sm:tracking-wider leading-tight'
    : 'px-1.5 py-px text-[10px] sm:px-2.5 sm:py-1 sm:text-[12px] leading-tight'

  return (
    <div className="absolute bottom-1 left-1 sm:bottom-2 sm:left-2 z-10 flex flex-col gap-px sm:gap-1 max-w-[calc(100%-8px)]">
      {badges.map((b) => (
        <div
          key={b.key}
          className={`text-white font-bold rounded-sm ${sizeCls}`}
          style={{
            backgroundColor: b.color,
            ...(b.dashed ? { border: '1px dashed rgba(255, 255, 255, 0.6)' } : {}),
          }}
        >
          {b.label}
        </div>
      ))}
    </div>
  )
}
