'use client'

import type { ResourceIO } from "@/types/flow"
import { newIO } from '@/utils/nodes'
import { perSecond } from "@/utils/rates"

type Props = {
  title: string
  ios: ResourceIO[]
  processTimeSec: number
  numberOfMachines: number
  onChange: (next: ResourceIO[]) => void
}

export default function IOEditor({ title, ios, processTimeSec, numberOfMachines, onChange }: Props) {
  return (
    <fieldset>
      <legend>{title}</legend>

      {
        ios.map(io => (
          <div key={io.id}>
            <label>
              Resource
              <input 
                value={io.resourceId}
                onChange={e => onChange(ios.map(x => x.id === io.id ? { ...x, resourceId: e.target.value }: x))}
               />
            </label>

            <label>
              Per Operation
              <input
                type="number"
                value={io.perCycle}
                onChange={e => onChange(ios.map(x => x.id === io.id ? { ...x, perCycle: Number(e.target.value ) }: x))}
              />
            </label>

            <div>
              {title} {perSecond(io.perCycle * numberOfMachines, processTimeSec).toFixed(3)} {io.resourceId === '' ? '-Unnamed-' : io.resourceId} Per Second
            </div>

            <button
              type="button"
              onClick={() => onChange(ios.filter(x => x.id !== io.id))}
            >
              Remove
            </button>
          </div>
        ))
      }
      <button
        type="button"
        onClick={() => onChange([...ios, newIO()])}
      >
        Add Resource
      </button>
    </fieldset>
  )
}