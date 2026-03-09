'use client'

import { useFrame } from '@react-three/fiber'
import { useBox, useRaycastVehicle } from '@react-three/cannon'
import * as THREE from 'three'
import type { WheelInfoOptions } from '@react-three/cannon'
import useCarStore from '@/store/carStore'
import { useVehicleControls } from '@/hooks/useVehicleControls'

interface VehicleProps {
  chassisRef: React.RefObject<THREE.Object3D | null>
}

const ENGINE_FORCE = 500
const MAX_STEER    = 0.3
const BRAKE_FORCE  = 20

// Resting height calculation:
//   ground y=0, wheel radius=0.5 → wheel center at y=0.5
//   suspensionRestLength=0.3 → connection point at y=0.8
//   wheel connection local y=-1 → chassis center at y=0.8+1=1.8
//   spawn at y=2 (just above rest) so wheels settle gently without impact bounce
const CHASSIS_SPAWN_Y = 2

export default function Vehicle({ chassisRef }: VehicleProps) {
  const activeCar = useCarStore((s) => s.activeCar)
  const controls  = useVehicleControls()

  // Filter Car wheels (ids 5,6,7,8) — front-left, front-right, rear-left, rear-right
  const carWheels = activeCar.wheels.filter(
    (w) => w.environment === 'Land' && w.name === 'Car'
  )

  // Wheel bodies: registered so the worker can write their transforms each postStep.
  // collisionFilterGroup/Mask=0 prevents them from interacting with ground or chassis.
  // Initial positions match expected rest position to avoid first-frame collision impulse.
  const [wFLRef] = useBox<THREE.Mesh>(() => ({ mass: 1, args: [0.5, 0.5, 0.5], collisionFilterGroup: 0, collisionFilterMask: 0, position: [-1, 0.7,  2] as [number,number,number] }))
  const [wFRRef] = useBox<THREE.Mesh>(() => ({ mass: 1, args: [0.5, 0.5, 0.5], collisionFilterGroup: 0, collisionFilterMask: 0, position: [ 1, 0.7,  2] as [number,number,number] }))
  const [wRLRef] = useBox<THREE.Mesh>(() => ({ mass: 1, args: [0.5, 0.5, 0.5], collisionFilterGroup: 0, collisionFilterMask: 0, position: [-1, 0.7, -1] as [number,number,number] }))
  const [wRRRef] = useBox<THREE.Mesh>(() => ({ mass: 1, args: [0.5, 0.5, 0.5], collisionFilterGroup: 0, collisionFilterMask: 0, position: [ 1, 0.7, -1] as [number,number,number] }))

  useBox(
    () => ({ mass: 150, args: [2, 0.5, 4], position: [0, CHASSIS_SPAWN_Y, 0] }),
    chassisRef as unknown as React.RefObject<THREE.Mesh>
  )

  const wheelInfos: WheelInfoOptions[] = carWheels.map((wheel) => ({
    radius:                      0.5,
    directionLocal:              [0, -1, 0],
    axleLocal:                   [-1, 0, 0],
    chassisConnectionPointLocal: wheel.position as [number, number, number],
    suspensionStiffness:         30,
    suspensionRestLength:        0.3,
    frictionSlip:                1.5,
    dampingRelaxation:           2.3,
    dampingCompression:          4.4,
    maxSuspensionForce:          100000,
    rollInfluence:               0.01,
    isFrontWheel:                wheel.axis === 'front',
  }))

  const [, vehicle] = useRaycastVehicle(() => ({
    chassisBody:      chassisRef as unknown as React.RefObject<THREE.Object3D>,
    wheels:           [wFLRef, wFRRef, wRLRef, wRRRef],
    wheelInfos,
    indexForwardAxis: 2,
    indexRightAxis:   0,
    indexUpAxis:      1,
  }))

  useFrame(() => {
    const { forward, backward, left, right, brake } = controls.current
    const force = forward ? ENGINE_FORCE : backward ? -ENGINE_FORCE : 0
    const steer = left ? MAX_STEER : right ? -MAX_STEER : 0
    const b     = brake ? BRAKE_FORCE : 0

    vehicle.applyEngineForce(force, 2)   // rear-left
    vehicle.applyEngineForce(force, 3)   // rear-right
    vehicle.setSteeringValue(steer, 0)   // front-left
    vehicle.setSteeringValue(steer, 1)   // front-right
    vehicle.setBrake(b, 0)
    vehicle.setBrake(b, 1)
    vehicle.setBrake(b, 2)
    vehicle.setBrake(b, 3)
  })

  return (
    <group>
      {/* Chassis */}
      <mesh ref={chassisRef as unknown as React.RefObject<THREE.Mesh>}>
        <boxGeometry args={[2, 0.5, 4]} />
        <meshStandardMaterial color="#78716c" />
      </mesh>

      {/* Wheels — physics body refs, cannon positions them each frame via postStep */}
      <mesh ref={wFLRef}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.5, 0.5, 0.5, 16]} />
          <meshStandardMaterial color="#1c1917" />
        </mesh>
      </mesh>
      <mesh ref={wFRRef}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.5, 0.5, 0.5, 16]} />
          <meshStandardMaterial color="#1c1917" />
        </mesh>
      </mesh>
      <mesh ref={wRLRef}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.5, 0.5, 0.5, 16]} />
          <meshStandardMaterial color="#1c1917" />
        </mesh>
      </mesh>
      <mesh ref={wRRRef}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.5, 0.5, 0.5, 16]} />
          <meshStandardMaterial color="#1c1917" />
        </mesh>
      </mesh>
    </group>
  )
}
