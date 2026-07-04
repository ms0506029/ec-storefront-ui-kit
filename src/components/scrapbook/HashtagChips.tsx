'use client'

import Link from 'next/link'

interface RawHashtagChip {
  label?: string | null
  href?: string | null
  id?: string | null
}

interface Props {
  /** 後台 SiteSettings.hotKeywords，未設則隱藏 */
  tags?: RawHashtagChip[] | null
}

/**
 * 熱門 hashtag chips — 手機版 Header 搜尋框下方橫向滾動
 * 資料來自 SiteSettings.hotKeywords 後台配置
 * 用途：降低用戶輸入成本，直接點擊熱門詞跳轉
 */
export function HashtagChips({ tags }: Props) {
  const validTags = (tags || []).filter(
    (t): t is { label: string; href: string; id?: string | null } =>
      typeof t?.label === 'string' && t.label.trim() !== '' && typeof t?.href === 'string' && t.href.trim() !== '',
  )

  if (validTags.length === 0) return null

  return (
    <div className="md:hidden pb-2">
      <div className="flex gap-2 overflow-x-auto px-4 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
        {validTags.map((tag, idx) => (
          <Link
            key={tag.id || `${tag.href}-${idx}`}
            href={tag.href}
            className="flex-shrink-0 px-2.5 py-[3px] border border-[#E8E4E0] rounded-full text-[11px] text-[#2D2926] bg-white hover:border-[#C89B6D] hover:text-[#C89B6D] transition-colors whitespace-nowrap font-medium leading-tight"
          >
            {tag.label}
          </Link>
        ))}
      </div>
    </div>
  )
}
