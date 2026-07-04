'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'

import { trackSelectPromotion } from '@/lib/analytics/ecommerce'

export interface HeroSlide {
  id: string
  image: string
  badge?: string
  badgeType?: 'primary' | 'sale' | 'new'
  title: string
  description?: string
  ctaText: string
  ctaLink: string
}

export interface HeroCarouselProps {
  slides?: HeroSlide[]
}

const defaultSlides: HeroSlide[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200',
    badge: '2025 WINTER',
    badgeType: 'primary',
    title: '日本精選時尚\n直送到府',
    description: 'Curated select brands and new arrivals',
    ctaText: 'SHOP NOW →',
    ctaLink: '/shop',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=1200',
    badge: 'MAX 70% OFF',
    badgeType: 'sale',
    title: 'WINTER SALE\n開催中',
    description: '期間限定特別優惠',
    ctaText: 'VIEW SALE →',
    ctaLink: '/shop/sale',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200',
    badge: 'NEW ARRIVAL',
    badgeType: 'new',
    title: '春の新作\n先行予約',
    description: '2026 Spring Collection',
    ctaText: 'PRE-ORDER →',
    ctaLink: '/shop/new',
  },
]

/**
 * Wabi-sabi V2 Hero Carousel
 *
 * 純 CSS + React 實現，無需 Swiper 依賴
 * - 露出效果：左右可見前後幻燈片
 * - 自動播放：5 秒切換
 * - 響應式設計
 */
export function HeroCarousel({ slides = defaultSlides }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const getBadgeClass = (type?: string) => {
    switch (type) {
      case 'sale':
        return 'bg-[#BF6B63]'
      case 'new':
        return 'bg-[#7C9A72]'
      default:
        return 'bg-[#C89B6D]'
    }
  }

  const goToSlide = useCallback((index: number) => {
    setActiveIndex(index)
  }, [])

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length)
  }, [slides.length])

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }, [slides.length])

  // 自動播放
  useEffect(() => {
    if (!isAutoPlaying) return

    const timer = setInterval(() => {
      goToNext()
    }, 5000)

    return () => clearInterval(timer)
  }, [isAutoPlaying, goToNext])

  // 計算每張幻燈片的位置和樣式
  const getSlideStyle = (index: number) => {
    const diff = index - activeIndex
    const normalizedDiff =
      diff > slides.length / 2
        ? diff - slides.length
        : diff < -slides.length / 2
          ? diff + slides.length
          : diff

    const isActive = normalizedDiff === 0
    const isPrev = normalizedDiff === -1
    const isNext = normalizedDiff === 1

    let translateX = normalizedDiff * 75 // 基礎位移百分比
    let scale = 0.7
    let opacity = 0
    let zIndex = 0

    if (isActive) {
      translateX = 0
      scale = 1
      opacity = 1
      zIndex = 10
    } else if (isPrev || isNext) {
      scale = 0.85
      opacity = 0.6
      zIndex = 5
    } else if (Math.abs(normalizedDiff) === 2) {
      scale = 0.7
      opacity = 0.3
      zIndex = 1
    }

    return {
      transform: `translateX(${translateX}%) scale(${scale})`,
      opacity,
      zIndex,
      transition: 'all 0.5s ease-out',
    }
  }

  return (
    <section
      className="relative bg-white py-2 md:py-8 overflow-hidden"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <div className="relative mx-auto" style={{ maxWidth: '1400px' }}>
        {/* 輪播容器 */}
        <div className="relative h-[200px] sm:h-[350px] md:h-[450px] flex items-center justify-center">
          {/* 內部右下角數字 indicator（醒目，手機常駐） */}
          <div className="sm:hidden absolute right-4 bottom-4 z-30 px-2.5 py-1 bg-black/60 text-white rounded-full text-[11px] font-display tracking-wider backdrop-blur-sm pointer-events-none">
            {activeIndex + 1} / {slides.length}
          </div>
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className="absolute w-[85%] sm:w-[70%] md:w-[60%] cursor-pointer"
              style={getSlideStyle(index)}
              onClick={() => goToSlide(index)}
            >
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <div className="relative aspect-video bg-[#FAFAFA]" style={{ minHeight: '160px' }}>
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    sizes="(max-width: 640px) 85vw, (max-width: 768px) 70vw, 60vw"
                    priority={index <= 1}
                    loading={index <= 1 ? 'eager' : 'lazy'}
                    quality={75}
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-10 bg-gradient-to-t from-black/60 to-transparent text-white">
                    {slide.badge && (
                      <span
                        className={`inline-block px-3 sm:px-4 py-1 sm:py-1.5 ${getBadgeClass(slide.badgeType)} text-white text-[11px] sm:text-[12px] font-semibold tracking-wider rounded-full mb-2 sm:mb-3`}
                      >
                        {slide.badge}
                      </span>
                    )}
                    <h2 className="font-display text-lg sm:text-2xl md:text-[28px] font-bold leading-tight mb-1 sm:mb-2 whitespace-pre-line">
                      {slide.title}
                    </h2>
                    {slide.description && (
                      <p className="text-xs sm:text-sm md:text-base opacity-90 mb-2 sm:mb-4 hidden sm:block">
                        {slide.description}
                      </p>
                    )}
                    <Link
                      href={slide.ctaLink}
                      className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 min-h-[44px] bg-white text-[#2D2926] text-[11px] sm:text-[13px] font-semibold rounded-full hover:bg-[#C89B6D] hover:text-white transition-all duration-200"
                      onClick={(e) => {
                        e.stopPropagation()
                        trackSelectPromotion({
                          promotion_id: slide.id,
                          promotion_name: slide.title.replace(/\n/g, ' '),
                          creative_slot: 'hero-carousel',
                        })
                      }}
                    >
                      {slide.ctaText}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 導航按鈕 */}
        <button
          onClick={goToPrev}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Previous slide"
        >
          <svg className="w-5 h-5 text-[#2D2926]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={goToNext}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Next slide"
        >
          <svg className="w-5 h-5 text-[#2D2926]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* 桌面：分頁小圓點（手機 indicator 已在 carousel 內部右下角） */}
        <div className="hidden sm:flex justify-center gap-2 mt-6">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === activeIndex ? 'bg-[#C89B6D] w-6' : 'bg-[#E8E4E0]'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
