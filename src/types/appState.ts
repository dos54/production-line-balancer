export type Node = {
  id: string
  name: string
  processTime: number
  inputs: string[]
  outputs: string[]
  previousMachine?: string
  nextMachine?: string
}

export type AppState = {
  nodes: Node[]
}