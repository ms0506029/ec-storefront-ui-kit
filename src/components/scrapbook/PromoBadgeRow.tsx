'use client'

import Link from 'next/link'

import { trackSelectPromotion } from '@/lib/analytics/ecommerce'

export interface PromoBadge {
  id: string
  label: string
  href: string
  color: 'orange' | 'green' | 'red' | 'pink'
}

export interface PromoBadgeRowProps {
  badges: PromoBadge[]
}

const colorStyles = {
  orange: 'bg-scrapbook-primary text-white border border-scrapbook-primary',
  green: 'bg-scrapbook-secondary text-white border border-scrapbook-secondary',
  red: 'bg-scrapbook-accent text-white border border-scrapbook-accent',
  pink: 'bg-white text-scrapbook-fg-light border border-scrapbook-border hover:border-scrapbook-primary hover:text-scrapbook-primary',
}

/**
 * Promo Badge Row
 * 
 * 促銷標籤列，顯示於 Hero 下方
 */
export function PromoBadgeRow({ badges }: PromoBadgeRowProps) {
  return (
    <section className="py-4 bg-white">
      <div className="container">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {badges.map((badge) => (
            <Link
              key={badge.id}
              href={badge.href}
              onClick={() => {
                trackSelectPromotion({
                  promotion_id: badge.id,
                  promotion_name: badge.label,
                  creative_slot: 'promo-badge-row',
                })
              }}
              className={`
                inline-flex items-center px-5 py-2.5 rounded-full
                font-display text-xs font-medium tracking-wider
                transition-all hover:opacity-90
                ${colorStyles[badge.color]}
              `}
            >
              {badge.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
