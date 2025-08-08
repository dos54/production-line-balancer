'use client'

import { useState, useEffect } from 'react'
import NodeCard from '@/components/NodeCard/NodeCard'

import styles from './Application.module.css'

import type { Node } from '@/types/appState'

let nodeCounter = 0

export function generateNewNode(): Node {
  return {
    id: `node-${++nodeCounter}`,
    name: `New Node`,
    processTime: 0,
    inputs: [],
    outputs: [],
  }
}

export default function Application() {

  const [nodes, setNodes] = useState<Node[]>([])

  // Check if appState already exists in localStorage, if not then generate one with seed values
  useEffect(() => {
    const saved = localStorage.getItem('appState')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) setNodes(parsed)
      } catch {
        console.warn('Invalid JSON in localStorage')
      }
    } else {
      setNodes([
        { id: '1', name: 'Cutter', processTime: 5, inputs: [], outputs: [] },
        { id: '2', name: 'Assembler', processTime: 10, inputs: ['1'], outputs: [] }
      ])
    }
  }, [])

  useEffect(() => {
    const timeout = setTimeout(() => {
      localStorage.setItem('appState', JSON.stringify(nodes))
    }, 300)

    return () => clearTimeout(timeout)
  }, [nodes])

  const updateNode = (id: string, data: Partial<Node>) => {
    setNodes(prev =>
      prev.map(n => (n.id === id ? { ...n, ...data } : n))
    )
  }

  const insertNodeAfter = (id: string, newNode: Node) => {
    setNodes(prev => {
      const index = prev.findIndex(n => n.id === id)
      if (index === -1) return prev
      const updated = [...prev]
      updated.splice(index + 1, 0, newNode)
      return updated
    })
  }

  return (
    <div className={styles.cardHolder}>
      {nodes.map(node => (
        <NodeCard key={node.id} node={node} updateNode={updateNode} insertAfter={insertNodeAfter} />
      ))}
    </div>
  )
}
