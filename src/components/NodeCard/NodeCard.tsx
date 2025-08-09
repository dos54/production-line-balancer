import styles from './NodeCard.module.css'

import type { Machine } from "@/types/flow"

import { generateNewMachine } from '@/utils/nodes'
import IOEditor from '../IOEditor/IOEditor'

type Props = {
  machine: Machine
  updateNode: (id: string, data: Partial<Machine>) => void
  insertAfter: (id: string, newNode: Machine) => void
  deleteNode: (id: string) => void
}

export default function NodeCard({machine, updateNode, insertAfter, deleteNode}: Props) {
  return (
    <div className={styles.card}>
      <label>
        Machine Name
        <input type="text"
          value={machine.name}
          onChange={e => 
            updateNode(machine.id, {name: e.target.value})
          }
        />
      </label>
      <label>
        Number of Machines
        <input type="number" 
          value={machine.numberOfMachines}
          onChange={e => updateNode(machine.id, { numberOfMachines: Number(e.target.value) })}
        />
      </label>
      <label>
        Process Time (Seconds)
        <input type="number"
          value={machine.processTimeSec}
          onChange={e => 
            updateNode(machine.id, {processTimeSec: Number(e.target.value) })
          }
        />
      </label>

      <IOEditor 
        title={`${machine.name} Consumes`}
        ios={machine.consumes}
        processTimeSec={machine.processTimeSec}
        numberOfMachines={machine.numberOfMachines}
        onChange={next => updateNode(machine.id, { consumes: next })}
      />

      <IOEditor 
        title={`${machine.name} Produces`}
        ios={machine.produces}
        processTimeSec={machine.processTimeSec}
        numberOfMachines={machine.numberOfMachines}
        onChange={next => updateNode(machine.id, { produces: next })}
      />

      <button onClick={() => insertAfter(machine.id, generateNewMachine())}> + </button>
      <button onClick={() => deleteNode(machine.id)}> - </button>
    </div>
  )
}