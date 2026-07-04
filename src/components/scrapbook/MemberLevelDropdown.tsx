'use client'

/**
 * Header 用戶頭像下拉面板
 * - 桌面：hover 展開
 * - 手機：點擊展開
 * - 顯示：等級徽章 + 點數 + 升等進度 + 快速選單
 */
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { User, ChevronDown } from 'lucide-react'
import { useAuth } from '@/providers/Auth'

interface MemberLiteData {
  name: string
  levelName: string
  levelBadge: string
  points: number
  progressPercent: number
  amountToNext: number | null
  nextLevelName: string | null
  isMaxLevel: boolean
}

export function MemberLevelDropdown() {
  const { user, status, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const [data, setData] = useState<MemberLiteData | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!user) {
      setData(null)
      return
    }
    fetch('/api/personalized/welcome-data?recentIds=', { credentials: 'include' })
      .then((r) => r.json())
      .then((json) => {
        if (json?.success && json?.data?.member) {
          const m = json.data.member
          setData({
            name: m.name,
            levelName: m.current?.name || '',
            levelBadge: m.current?.badge || '🏷️',
            points: m.points || 0,
            progressPercent: m.progressPercent || 0,
            amountToNext: m.amountToNext ?? null,
            nextLevelName: m.next?.name ?? null,
            isMaxLevel: Boolean(m.isMaxLevel),
          })
        }
      })
      .catch(() => {})
  }, [user])

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  if (status !== 'loggedIn' || !user) {
    return (
      <Link
        href="/login"
        aria-label="登入"
        className="relative p-2 hover:bg-[#FAFAFA] rounded-full transition-all duration-200 group"
      >
        <User className="w-5 h-5 text-[#9A9590] group-hover:text-[#C89B6D] transition-colors" strokeWidth={1.5} />
      </Link>
    )
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 p-2 hover:bg-[#FAFAFA] rounded-full transition-colors"
        aria-expanded={open}
      >
        <User className="w-5 h-5 text-[#9A9590] group-hover:text-[#C89B6D]" strokeWidth={1.5} />
        {data && (
          <span className="hidden md:inline text-xs text-[#C89B6D]">
            {data.levelBadge}
          </span>
        )}
        <ChevronDown className="hidden md:block w-3 h-3 text-[#9A9590]" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-[#E8E4E0] z-50 overflow-hidden">
          {data ? (
            <>
              <div className="p-4 bg-gradient-to-br from-[#FFF9F2] to-[#FFF4E6]">
                <p className="text-xs text-[#9A9590]">歡迎回來</p>
                <p className="text-sm font-semibold text-[#2D2926]">
                  👋 {data.name || user.name || '會員'}
                </p>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-[#6B6560]">
                    {data.levelBadge} {data.levelName}
                  </span>
                  <span className="font-semibold text-[#C89B6D]">
                    {data.points.toLocaleString()} 點
                  </span>
                </div>
                <div className="mt-2 h-1.5 bg-white rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#C89B6D] to-[#E8C89B]"
                    style={{ width: `${data.progressPercent}%` }}
                  />
                </div>
                {data.isMaxLevel ? (
                  <p className="mt-1.5 text-[11px] text-[#C89B6D]">🎉 已達最高等級</p>
                ) : data.amountToNext != null && data.nextLevelName ? (
                  <p className="mt-1.5 text-[11px] text-[#9A9590]">
                    再消費 NT${data.amountToNext.toLocaleString()} 升 {data.nextLevelName}
                  </p>
                ) : null}
              </div>
              <div className="p-2">
                <DropdownLink href="/account" label="我的帳戶" />
                <DropdownLink href="/account/orders" label="訂單記錄" />
                <DropdownLink href="/account/points" label="點數紀錄" />
                <DropdownLink href="/account/wishlist" label="願望清單" />
                <DropdownLink href="/account/following" label="追蹤品牌" />
                <DropdownLink href="/announcements/member-benefits" label="會員等級" />
                <button
                  onClick={async () => {
                    setOpen(false)
                    await logout()
                  }}
                  className="w-full text-left px-3 py-2 text-sm text-[#C0392B] hover:bg-[#FAFAFA] rounded-md"
                >
                  登出
                </button>
              </div>
            </>
          ) : (
            <div className="p-4 text-center text-xs text-[#9A9590]">載入中...</div>
          )}
        </div>
      )}
    </div>
  )
}

function DropdownLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="block px-3 py-2 text-sm text-[#2D2926] hover:bg-[#FAFAFA] rounded-md transition-colors"
    >
      {label}
    </Link>
  )
}
