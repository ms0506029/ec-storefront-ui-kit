import Link from 'next/link'

/**
 * Wabi-sabi V2 - Information Section
 *
 * 輪播下方的公告列表區塊
 */

export interface InformationItem {
  id: string
  date: string
  title: string
  href?: string
}

export interface InformationSectionProps {
  items: InformationItem[]
  viewAllHref?: string
}

export function InformationSection({
  items,
  viewAllHref = '/announcements',
}: InformationSectionProps) {
  return (
    <section className="py-1 md:py-3 bg-white border-t border-[#E8E4E0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <dl className="space-y-0 md:space-y-1">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-2.5 md:gap-4 py-1 md:py-1.5 border-b border-[#E8E4E0]/50"
            >
              <dt className="flex-shrink-0 text-[11px] md:text-sm text-[#9A9590] font-display leading-tight">
                {item.date}
              </dt>
              <dd className="flex-1 min-w-0">
                {item.href ? (
                  <Link
                    href={item.href}
                    className="text-[13px] md:text-sm text-[#2D2926] hover:text-[#C89B6D] transition-colors line-clamp-1 leading-tight"
                  >
                    {item.title}
                  </Link>
                ) : (
                  <span className="text-[13px] md:text-sm text-[#2D2926] line-clamp-1 leading-tight">
                    {item.title}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <div className="text-right mt-1 md:mt-3">
          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-1 text-xs md:text-sm text-[#C89B6D] hover:text-[#6B5E50] transition-colors font-display"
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
