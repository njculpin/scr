'use client'

import { forwardRef, useState, useRef } from 'react'
import * as THREE from 'three'
import { TransformControls } from '@react-three/drei'
import useCarStore from '@/store/carStore'
import type { Wheel as WheelType } from '@/types/car'

interface WheelProps {
  name: string
  config: WheelType
}

const RADIAL_SEGMENTS = 22

const Wheel = forwardRef<THREE.Group, WheelProps>(({ config: wheelConfig }, ref) => {
  const { radius, width } = wheelConfig

  const editTool = useCarStore((s) => s.editTool)
  const setCarWheelPosition = useCarStore((s) => s.setCarWheelPosition)
  const setCarWheelScale = useCarStore((s) => s.setCarWheelScale)

  const [active, setActive] = useState<THREE.Mesh | null>(null)
  const wheelRef = useRef<THREE.Mesh>(null)

  const limit = (n: number, min = -1, max = 1) => Math.min(Math.max(n, min), max)

  const updateObjectPosition = () => {
    if (editTool === 'None' || !wheelRef.current || !active) return
    const posX = limit(wheelRef.current.position.x, -2.5, 2.5)
    const posY = limit(wheelRef.current.position.y, 0, 2.5)
    const posZ = limit(wheelRef.current.position.z, -2.5, 2.5)
    const pos: [number, number, number] = [posX, posY, posZ]
    const mirrorPos: [number, number, number] = [posX * -1, posY, posZ]

    const id = active.name
    const mirrorMap: Record<string, string> = {
      '2': '3', '3': '2',
      '5': '6', '6': '5',
      '7': '8', '8': '7',
      '9': '10', '10': '9',
      '12': '13', '13': '12',
    }
    setCarWheelPosition(id, pos)
    if (mirrorMap[id]) {
      setCarWheelPosition(mirrorMap[id], mirrorPos)
    }
  }

  const updateObjectScale = () => {
    if (editTool === 'None' || !wheelRef.current || !active) return
    const scaleX = limit(wheelRef.current.scale.x, 1, 3)
    const scaleY = limit(wheelRef.current.scale.y, 1, 3)
    const scaleZ = limit(wheelRef.current.scale.z, 1, 3)
    const scale: [number, number, number] = [scaleX, scaleY, scaleZ]

    const id = active.name
    setCarWheelScale(id, scale)
    const mirrorMap: Record<string, string> = {
      '2': '3', '3': '2',
      '5': '6', '6': '5',
      '7': '8', '8': '7',
      '9': '10', '10': '9',
      '12': '13', '13': '12',
    }
    if (mirrorMap[id]) {
      setCarWheelScale(mirrorMap[id], scale)
    }
  }

  return (
    <group ref={ref}>
      {active && editTool === 'Translate' && (
        <TransformControls object={active} mode="translate" onObjectChange={updateObjectPosition} />
      )}
      {active && editTool === 'Scale' && (
        <TransformControls object={active} mode="scale" onObjectChange={updateObjectScale} />
      )}

      <group
        rotation={wheelConfig.rotation}
        position={wheelConfig.position}
        scale={wheelConfig.scale}
      >
        <mesh>
          <cylinderGeometry args={[radius, radius, width, RADIAL_SEGMENTS]} />
          <meshBasicMaterial color="#44403c" />
        </mesh>
      </group>

      <mesh
        ref={wheelRef}
        scale={wheelConfig.scale}
        rotation={wheelConfig.rotation}
        position={wheelConfig.position}
        name={wheelConfig.id}
        onPointerDown={(e) => {
          if (editTool !== 'Translate' && editTool !== 'Scale') return
          e.stopPropagation()
          setActive(e.object as THREE.Mesh)
        }}
      >
        <cylinderGeometry args={[radius, radius, width, RADIAL_SEGMENTS]} />
        <meshStandardMaterial color="white" opacity={0} transparent />
      </mesh>
    </group>
  )
})

Wheel.displayName = 'Wheel'
export default Wheel
