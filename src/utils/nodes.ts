import type { Machine, ResourceIO } from '@/types/flow'

export function generateNewMachine(): Machine {
  return {
    id: crypto.randomUUID(),
    name: 'New Machine',
    numberOfMachines: 1,
    processTimeSec: 0,
    consumes: [],
    produces: []
  }
}

export function removeMachineNode(nodes: Machine[], id: string): Machine[] {
  return nodes.filter(n => n.id !== id)
}



export const newIO = (): ResourceIO => ({
  id: crypto.randomUUID(),
  resourceId: '',
  perCycle: 0
})

export const updateIO = (ios: ResourceIO[], id: string, patch: Partial<ResourceIO>) => (
  ios.map(io => (io.id === id ? { ...io, ...patch }: io))
)

export const removeIO = (ios: ResourceIO[], id: string) => (
  ios.filter(io => io.id !== id)
)