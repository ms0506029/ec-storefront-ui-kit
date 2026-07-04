'use client'

import { createContext, useContext } from 'react'
import type { SitewidePromotionInfo } from '@/lib/shop/get-sitewide-promotions'

const SitewidePromoCtx = createContext<SitewidePromotionInfo | null>(null)

export function SitewidePromoProvider({
  data,
  children,
}: {
  data: SitewidePromotionInfo
  children: React.ReactNode
}) {
  return <SitewidePromoCtx.Provider value={data}>{children}</SitewidePromoCtx.Provider>
}

export function useSitewidePromo(): SitewidePromotionInfo | null {
  return useContext(SitewidePromoCtx)
}
