'use client'

import { useAuth } from '@/providers/Auth'
import { Heart } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { toast } from 'sonner'

const STORAGE_KEY = 'wishlist_product_ids'

const readCache = (): Set<string> => {
  if (typeof window === 'undefined') return new Set()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? new Set(JSON.parse(raw)) : new Set()
  } catch {
    return new Set()
  }
}

const writeCache = (set: Set<string>) => {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)))
  } catch {}
}

interface Props {
  productId: string
  className?: string
}

export function CardLikeButton({ productId, className = '' }: Props) {
  const { user, status } = useAuth()
  const [isLiked, setIsLiked] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    setIsLiked(readCache().has(productId))
  }, [productId])

  const toggle = useCallback(
    async (e: React.MouseEvent) => {
      e.preventDefault()
      e.stopPropagation()

      if (status !== 'loggedIn' || !user) {
        toast.error('請先登入才能收藏商品')
        return
      }

      setBusy(true)
      const newLiked = !isLiked
      setIsLiked(newLiked)

      const cache = readCache()
      if (newLiked) cache.add(productId)
      else cache.delete(productId)
      writeCache(cache)

      try {
        if (newLiked) {
          const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/wishlist`, {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              productId,
              variant: { color: '', size: '', sku: '' },
              notifyOnPriceDrop: true,
            }),
          })
          if (!res.ok) throw new Error('add failed')
          toast.success('已加入收藏')
        } else {
          const listRes = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/wishlist`, {
            credentials: 'include',
          })
          if (listRes.ok) {
            const data = await listRes.json()
            const item = (data.items || []).find((i: { product: string | { id: string } }) =>
              typeof i.product === 'object' ? i.product.id === productId : i.product === productId,
            )
            if (item?.id) {
              await fetch(
                `${process.env.NEXT_PUBLIC_SERVER_URL}/api/wishlist?id=${item.id}`,
                { method: 'DELETE', credentials: 'include' },
              )
              toast.success('已從收藏移除')
            }
          }
        }
      } catch {
        // 回滾
        setIsLiked(!newLiked)
        const rollback = readCache()
        if (newLiked) rollback.delete(productId)
        else rollback.add(productId)
        writeCache(rollback)
        toast.error('操作失敗，請稍後再試')
      } finally {
        setBusy(false)
      }
    },
    [isLiked, productId, status, user],
  )

  // 用 inline style 強制 24×24 (跟排名 badge 同大小) — 繞過 webpack chunk cache
  return (
    <button
      type="button"
      onClick={toggle}
      disabled={busy}
      aria-label={isLiked ? '從收藏移除' : '加入收藏'}
      className={className}
      style={{
        position: 'absolute',
        top: '8px',
        right: '8px',
        zIndex: 10,
        width: '24px',
        height: '24px',
        minWidth: '24px',
        minHeight: '24px',
        borderRadius: '9999px',
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.06)',
        border: 'none',
        cursor: 'pointer',
        padding: 0,
      }}
    >
      <Heart
        style={{
          width: '12px',
          height: '12px',
          color: isLiked ? '#dc2626' : '#9A9590',
          fill: isLiked ? '#dc2626' : 'none',
          transition: 'color 0.2s',
        }}
      />
    </button>
  )
}
