import styles from './NodeCard.module.css'

import type { Node } from "@/types/appState"

import { generateNewNode } from '../Application/Application'

type Props = {
  node: Node
  updateNode: (id: string, data: Partial<Node>) => void
  insertAfter: (id: string, newNode: Node) => void
}

export default function NodeCard({node, updateNode, insertAfter}: Props) {
  return (
    <div className={styles.card}>
      <label>
        Machine Name
        <input type="text"
          value={node.name}
          onChange={e => 
            updateNode(node.id, {name: e.target.value})
          }
        />
      </label>
      <label>
        Process Time
        <input type="number"
          value={node.processTime}
          onChange={e => 
            updateNode(node.id, {processTime: Number(e.target.value) })
          }
        />
      </label>
      <button onClick={() => insertAfter(node.id, generateNewNode())}> + </button>
    </div>
  )
}