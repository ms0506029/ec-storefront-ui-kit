'use client'

import { cn } from '@/utilities/cn'
import Link from 'next/link'
import React from 'react'

/**
 * Scrapbook Design System - IconsNav
 *
 * 剪貼簿風格的圖示導航。
 * 具有圓形白色背景、懸停變主色效果。
 *
 * Mobile 緊湊規則（避免擠壓）：
 * - ≤4 icons：圓圈 48px、gap 4px、justify-around
 * - ≥5 icons：圓圈縮 44px、gap 0、容器設 max-w 確保平均分配，label 強制 nowrap+truncate
 */

export interface IconNavItem {
  id: string
  label: string
  icon: React.ReactNode
  href: string
}

export interface IconsNavProps {
  items: IconNavItem[]
  className?: string
}

export function IconsNav({ items, className }: IconsNavProps) {
  const isCompact = items.length >= 5

  return (
    <section className={cn('py-2 sm:py-4 bg-white', className)}>
      <div className="container">
        {/* mobile: nowrap + justify-around 確保 icon 一排不換行；5+ icons 時縮 gap */}
        <div
          className={cn(
            'flex flex-nowrap sm:flex-wrap justify-around sm:justify-center sm:gap-8 md:gap-14',
            isCompact ? 'gap-0' : 'gap-1',
          )}
        >
          {items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                'group flex flex-col items-center gap-1 sm:gap-2.5 flex-shrink-0',
                // 5+ icons mobile 限寬，平均分配 1/5 寬度
                isCompact && 'basis-1/5 max-w-[20%] sm:basis-auto sm:max-w-none',
              )}
            >
              {/* 圓形圖示容器 - mobile 4 icons 用 48px，5+ icons 縮 44px / desktop 統一 64-80 */}
              <div
                className={cn(
                  isCompact ? 'w-11 h-11' : 'w-12 h-12',
                  'sm:w-16 sm:h-16 md:w-20 md:h-20',
                  'flex items-center justify-center',
                  'bg-white',
                  'border border-scrapbook-border',
                  'rounded-full',
                  'transition-all duration-200',
                  'group-hover:border-scrapbook-primary',
                  'group-hover:shadow-card',
                )}
              >
                <div
                  className={cn(
                    isCompact ? 'w-[18px] h-[18px]' : 'w-5 h-5',
                    'sm:w-7 sm:h-7 md:w-8 md:h-8',
                    'text-scrapbook-muted',
                    'group-hover:text-scrapbook-primary',
                    'transition-colors',
                  )}
                >
                  {item.icon}
                </div>
              </div>

              {/* 標籤：5+ icons mobile 縮成 10px + truncate 避免擠壓 */}
              <span
                className={cn(
                  'font-display font-medium',
                  isCompact ? 'text-[10px] max-w-full truncate' : 'text-[11px]',
                  'sm:text-xs sm:max-w-none sm:truncate-none',
                  'text-scrapbook-muted',
                  'group-hover:text-scrapbook-primary',
                  'transition-colors',
                )}
              >
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default IconsNav
