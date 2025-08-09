'use client'

import { useEffect, useRef, useState } from 'react'
import type { Machine } from '@/types/flow'

type Options = {
  storageKey?: string
  debounceMs?: number
}

export function useNodes(seed: Machine[], opts: Options = {}) {
  const { storageKey = 'production-balancer:nodes', debounceMs = 300 } = opts
  const [nodes, setNodes] = useState<Machine[]>([])
  const timerRef = useRef<number | null>(null)

  // Load once
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          setNodes(parsed)
          return
        }
      }
    } catch {
      console.warn('Failed to parse nodes from localStorage')
    }
    setNodes(seed)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]) // seed is only fallback; exclude to avoid reloads if seed changes

  // Debounced save
  useEffect(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(nodes))
      } catch {
        console.warn('Failed to write nodes to localStorage')
      }
    }, debounceMs)
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [nodes, storageKey, debounceMs])

  // Utilities
  const resetToSeed = () => setNodes(seed)
  const clearStorage = () => localStorage.removeItem(storageKey)

  return { nodes, setNodes, resetToSeed, clearStorage } as const
}
