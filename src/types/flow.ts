export type Resource = {
  id: string,
  name: string,
}

export type ResourceId = string // Note, this should reference the id of the resource

export type ResourceIO = {
  id: string
  resourceId: ResourceId,
  perCycle: number,
}

export type Machine = {
  id: string
  name: string
  numberOfMachines: number
  processTimeSec: number
  consumes: ResourceIO[]
  produces: ResourceIO[]
  externalInputs?: ResourceId[]
}


export type Edge = {
  id: string
  from: string            // Machine.id (producer)
  to: string              // Machine.id (consumer)
  resourceId: ResourceId  // what resource is moved
}

export type AppState = {
  machines: Machine[]
  edges: Edge[]
  version: 1
}