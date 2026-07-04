'use client'

/**
 * Wabi-sabi V2 - Trust Badges
 *
 * 信任徽章區塊（日本直送、正品保證、安全結帳、輕鬆退換）
 */

export function TrustBadges() {
  const badges = [
    {
      icon: (
        <svg
          className="w-5 h-5 text-[#C89B6D]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8"
          />
        </svg>
      ),
      title: '日本直送',
      subtitle: 'Japan Direct',
    },
    {
      icon: (
        <svg
          className="w-5 h-5 text-[#C89B6D]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
      title: '正品保證',
      subtitle: 'Authentic',
    },
    {
      icon: (
        <svg
          className="w-5 h-5 text-[#C89B6D]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
          />
        </svg>
      ),
      title: '安全結帳',
      subtitle: 'Secure Pay',
    },
    {
      icon: (
        <svg
          className="w-5 h-5 text-[#C89B6D]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          />
        </svg>
      ),
      title: '輕鬆退換',
      subtitle: 'Easy Return',
    },
  ]

  return (
    <section className="py-8 bg-[#FAFAFA] border-y border-[#E8E4E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {badges.map((badge, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white border border-[#E8E4E0] rounded-full flex items-center justify-center">
                {badge.icon}
              </div>
              <div>
                <div className="font-display text-xs font-semibold text-[#2D2926]">
                  {badge.title}
                </div>
                <div className="text-[10px] text-[#9A9590]">{badge.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
