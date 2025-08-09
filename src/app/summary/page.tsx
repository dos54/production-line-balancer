'use client'

import { useEffect, useState } from "react"
import type { AppState, Machine } from "@/types/flow"
import { aggregateRates } from "@/utils/rates"

const STORAGE_KEY = 'production-balancer:nodes'

export default function SummaryPage() {
  const [appState, setAppState] = useState<AppState | null>(null)

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return
    try {
      const parsed = JSON.parse(raw) as Machine[]
      if (Array.isArray(parsed)) {
        const appStateFromNodes: AppState = {
          version: 1,
          machines: parsed,
          edges: []
        }
        setAppState(appStateFromNodes)
      }
    } catch {
      
    }
  }, [])

  if (!appState) {
    return (
      <div>
        <h1>
          Production Summary
        </h1>
        <p>No data to summarize</p>
      </div>
    )
  }
  
  const { totalConsumesPerSecond, totalProducesPerSecond } = aggregateRates(appState)

  return (
    <div>
      <h1>
        Production Summary
      </h1>

      <section>
        <h2>Consumes (per second)</h2>
        {
          Object.keys(totalConsumesPerSecond).length === 0 ? (
            <p>None</p>
          ) : (
            <ul>
              {
                Object.entries(totalConsumesPerSecond).map(([resourceId, ratePerSecond]) => (
                  <li key={resourceId}>
                    {resourceId}: {ratePerSecond.toFixed(3)}
                  </li>
                ))
              }
            </ul>
          )
        }
      </section>

      <section>
        <h2>
          Produces
        </h2>
        {Object.keys(totalProducesPerSecond).length === 0 ? (
          <p>None</p>
        ) : (
          <ul>
            {
              Object.entries(totalProducesPerSecond).map(([resourceId, ratePerSecond]) => (
                <li key={resourceId}>
                  {resourceId}: {ratePerSecond.toFixed(3)}
                </li>
              ))
            }
          </ul>
        )
      }
      </section>
    </div>
  )
}
