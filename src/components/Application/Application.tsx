'use client'

import { useMemo } from 'react'
import { useNodes } from '@/hooks/useNodes'
import NodeCard from '@/components/NodeCard/NodeCard'

import styles from './Application.module.css'

import type { Machine } from '@/types/flow'

import { generateNewMachine, removeMachineNode } from '@/utils/nodes'

export default function Application() {
  const seed = useMemo<Machine[]>(() => [generateNewMachine()], [])

  const { nodes, setNodes } = useNodes(
    seed,
    {
      storageKey: 'production-balancer:nodes', debounceMs: 300
    }
  )

  const updateMachine = (id: string, data: Partial<Machine>) => {
    setNodes(prev =>
      prev.map(n => (n.id === id ? { ...n, ...data } : n))
    )
  }

  const insertNodeAfter = (id: string, newNode: Machine) => {
    setNodes(prev => {
      const index = prev.findIndex(n => n.id === id)
      if (index === -1) return prev
      const updated = [...prev]
      updated.splice(index + 1, 0, newNode)
      return updated
    })
  }

  const addMachineToEnd = () => {
    setNodes(
      prev => [...prev, generateNewMachine()]
    )
  }

  const deleteNode = (id: string) => {
    setNodes(prev => removeMachineNode(prev, id))
  }

  return (
    <>
    <div className={styles.cardHolder}>
      {nodes.map(node => (
        <NodeCard key={node.id} 
          machine={node} 
          updateNode={updateMachine} 
          insertAfter={insertNodeAfter} 
          deleteNode={deleteNode} />
      ))}
    </div>
    <button
      onClick={addMachineToEnd}
    >
      +
    </button>
    </>

  )
}
