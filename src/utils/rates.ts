import { AppState, Machine, ResourceId } from "@/types/flow";

/** Calculate the rate of resources per second */
export function perSecond(perCycle: number, processTimeSec: number) {
  return processTimeSec > 0 ? perCycle / processTimeSec: 0
}

/** Figure out the rates for each resource utilized by the machine */
export function machineRates(m: Machine) {
  const consume = new Map<ResourceId, number>()
  const produce = new Map<ResourceId, number>()
  m.consumes.forEach(i => consume.set(i.resourceId, perSecond(i.perCycle, m.processTimeSec)))
  m.produces.forEach(o => produce.set(o.resourceId, perSecond(o.perCycle, m.processTimeSec)))
  return { consume, produce }
}



/** How many A needed to feed B for a resource */
export function machinesNeeded(
  producer: Machine,
  consumer: Machine,
  resourceId: ResourceId
) {
  const p = perSecond(
    producer.produces.find( x => x.resourceId === resourceId)?.perCycle ?? 0,
    producer.processTimeSec
  )
  const c = perSecond(
    consumer.consumes.find(x => x.resourceId === resourceId)?.perCycle ?? 0,
    consumer.processTimeSec
  )
  return c === 0 ? 0 : (c / (p || Number.EPSILON))
}

export function machineRatesPerSecond(machine: Machine): {
  consumesPerSecond: Record<ResourceId, number>
  producesPerSecond: Record<ResourceId, number>
} {
  const consumesPerSecond: Record<ResourceId, number> = {}
  const producesPerSecond: Record<ResourceId, number> = {}

  const scaleFactor = machine.numberOfMachines

  for (const input of machine.consumes) {
    const rate = perSecond(input.perCycle, machine.processTimeSec) * scaleFactor
    consumesPerSecond[input.resourceId] = (consumesPerSecond[input.resourceId] ?? 0) + rate
  }

  for (const output of machine.produces) {
    const rate = perSecond(output.perCycle, machine.processTimeSec) * scaleFactor
    producesPerSecond[output.resourceId] = (producesPerSecond[output.resourceId] ?? 0) + rate
  }

  return {consumesPerSecond, producesPerSecond}
}

export function aggregateRates(appState: AppState): {
  totalConsumesPerSecond: Record<ResourceId, number>
  totalProducesPerSecond: Record<ResourceId, number>
} {
  const totalConsumesPerSecond: Record<ResourceId, number> = {}
  const totalProducesPerSecond: Record<ResourceId, number> = {}

  for (const machineItem of appState.machines) {
    const { consumesPerSecond, producesPerSecond } = machineRatesPerSecond(machineItem)

    for (const [resourceId, rate] of Object.entries(consumesPerSecond)) {
      totalConsumesPerSecond[resourceId] = (totalConsumesPerSecond[resourceId] ?? 0) + rate
    }

    for (const [resourceId, rate] of Object.entries(producesPerSecond)) {
      totalProducesPerSecond[resourceId] = (totalProducesPerSecond[resourceId] ?? 0) + rate
    }
  }

  return { totalConsumesPerSecond, totalProducesPerSecond }
}