import type { Vector3Tuple, Environment } from './common'

export type FaceId =
  | 'front-bottom'
  | 'front-top'
  | 'back-bottom'
  | 'back-top'
  | 'bottom-front'
  | 'bottom-back'
  | 'top-back'
  | 'top-front'
  | 'left-bottom'
  | 'left-top'
  | 'right-top'
  | 'right-bottom'

export interface FaceColor {
  id: FaceId
  hex: string
}

export interface Body {
  id: string
  one: Vector3Tuple
  two: Vector3Tuple
  three: Vector3Tuple
  four: Vector3Tuple
  five: Vector3Tuple
  six: Vector3Tuple
  seven: Vector3Tuple
  eight: Vector3Tuple
  position: Vector3Tuple
  colors: FaceColor[]
  speed: number
  handling: number
  acceleration: number
  mass: number
  brake: number
}

export interface Wheel {
  id: string
  environment: Environment
  name: string
  axis: 'front' | 'rear'
  width: number
  radius: number
  scale: Vector3Tuple
  rotation: Vector3Tuple
  position: Vector3Tuple
  speed: number
  handling: number
  acceleration: number
  mass: number
  brake: number
}

export interface Engine {
  id: string
  environment: Environment
  name: string
  width: number
  height: number
  depth: number
  scale: Vector3Tuple
  rotation: Vector3Tuple
  position: Vector3Tuple
  speed: number
  handling: number
  acceleration: number
  mass: number
  brake: number
}

export interface Car {
  id: number
  environment: Environment
  name: string
  speed: number
  handling: number
  acceleration: number
  mass: number
  brake: number
  power: number
  bodies: Body[]
  wheels: Wheel[]
  engines: Engine[]
}
