'use client'

import Image from 'next/image'
import Link from 'next/link'

/**
 * Wabi-sabi V2 - News Section
 *
 * 3 種卡片風格:
 * - thumbnail: 2 欄縮圖卡片（預設，參考 Daytona Park）
 * - fullImage: 2 欄全幅圖片卡，文字疊加在底部
 * - list: 單欄列表，小縮圖 + 文字
 */

export interface NewsItemV2 {
  id: string
  title: string
  date: string
  image: string
  href?: string
  excerpt?: string
}

export interface NewsSectionV2Props {
  items?: NewsItemV2[]
  viewAllHref?: string
  cardStyle?: 'thumbnail' | 'fullImage' | 'list'
}

function formatImageSrc(src: string): string {
  if (!src) return ''
  if (src.startsWith('http')) return src
  return src.startsWith('/') ? src : `/${src}`
}

function ThumbnailCard({ item }: { item: NewsItemV2 }) {
  const imageSrc = formatImageSrc(item.image)

  const content = (
    <div className="group flex gap-3 sm:gap-4 items-start">
      <div className="flex-shrink-0 w-[64px] h-[64px] sm:w-[100px] sm:h-[100px] md:w-[140px] md:h-[140px] rounded-md sm:rounded-lg overflow-hidden bg-[#FAFAFA]">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={item.title}
            width={320}
            height={320}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-[#F0EDE8]" />
        )}
      </div>
      <div className="flex-1 pt-0.5 min-w-0">
        <h3 className="text-[13px] sm:text-sm md:text-base text-[#2D2926] font-medium leading-snug group-hover:text-[#C89B6D] transition-colors line-clamp-2">
          {item.title}
        </h3>
        <time className="block mt-1 text-[11px] sm:text-xs text-[#9A9590] font-display">
          {item.date}
        </time>
      </div>
    </div>
  )

  return item.href ? (
    <Link href={item.href}>{content}</Link>
  ) : (
    <div>{content}</div>
  )
}

function FullImageCard({ item }: { item: NewsItemV2 }) {
  const imageSrc = formatImageSrc(item.image)

  const content = (
    <div className="group relative aspect-[4/3] rounded-lg overflow-hidden bg-[#FAFAFA]">
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      ) : (
        <div className="w-full h-full bg-[#F0EDE8]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
        <h3 className="text-sm md:text-base text-white font-medium leading-relaxed line-clamp-2">
          {item.title}
        </h3>
        <time className="block mt-1.5 text-xs text-white/70 font-display">
          {item.date}
        </time>
      </div>
    </div>
  )

  return item.href ? (
    <Link href={item.href}>{content}</Link>
  ) : (
    <div>{content}</div>
  )
}

function ListCard({ item }: { item: NewsItemV2 }) {
  const imageSrc = formatImageSrc(item.image)

  const content = (
    <div className="group flex gap-3 sm:gap-4 items-center py-2.5 sm:py-3 border-b border-[#E8E4E0] last:border-b-0">
      <div className="flex-shrink-0 w-[44px] h-[44px] sm:w-[60px] sm:h-[60px] rounded-md overflow-hidden bg-[#FAFAFA]">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={item.title}
            width={120}
            height={120}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-[#F0EDE8]" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-[13px] sm:text-sm text-[#2D2926] font-medium leading-snug group-hover:text-[#C89B6D] transition-colors line-clamp-2">
          {item.title}
        </h3>
        <time className="block mt-0.5 text-[11px] sm:text-xs text-[#9A9590] font-display">
          {item.date}
        </time>
      </div>
    </div>
  )

  return item.href ? (
    <Link href={item.href}>{content}</Link>
  ) : (
    <div>{content}</div>
  )
}

export function NewsSectionV2({
  items,
  viewAllHref = '/news',
  cardStyle = 'thumbnail',
}: NewsSectionV2Props) {
  if (!items || items.length === 0) return null

  return (
    <section className="py-6 md:py-12 bg-white border-t border-[#E8E4E0]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-4 md:mb-8 text-center">
          <h2 className="font-display font-bold text-xl md:text-3xl text-[#2D2926] tracking-wider">
            NEWS
          </h2>
          <p className="text-xs md:text-sm text-[#9A9590] mt-1">ニュース</p>
        </div>

        {/* News Grid */}
        {cardStyle === 'list' ? (
          <div className="max-w-2xl mx-auto">
            {items.map((item) => (
              <ListCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-12 gap-y-3 md:gap-y-6">
            {items.map((item) =>
              cardStyle === 'fullImage' ? (
                <FullImageCard key={item.id} item={item} />
              ) : (
                <ThumbnailCard key={item.id} item={item} />
              ),
            )}
          </div>
        )}

        {/* View All Button */}
        <div className="text-center mt-5 md:mt-8">
          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-2 px-8 py-3 border border-[#E8E4E0] rounded-full text-sm font-display font-medium text-[#9A9590] hover:border-[#C89B6D] hover:text-[#C89B6D] transition-colors"
          >
            VIEW ALL
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
