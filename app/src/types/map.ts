import type { Vector3Tuple } from './common'

export type ToolAction = 'None' | 'Draw' | 'Edit' | 'Delete'

export interface LevelBlock {
  name: string
  frontLeft: number
  frontRight: number
  backLeft: number
  backRight: number
  position: Vector3Tuple
  rotation: Vector3Tuple
  color: string
}

export interface Level {
  id: string
  name: string
  items: LevelBlock[]
}

export interface LandTile {
  id: string
  x: number
  z: number
  elevation: number
  color: string
}
