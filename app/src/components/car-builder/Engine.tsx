'use client'

import { forwardRef, useState, useRef } from 'react'
import * as THREE from 'three'
import { TransformControls } from '@react-three/drei'
import useCarStore from '@/store/carStore'
import type { Engine as EngineType } from '@/types/car'
import LandEngine from './placeholders/LandEngine'
import MotoEngine from './placeholders/MotoEngine'
import TrikeEngine from './placeholders/TrikeEngine'
import AirEngine from './placeholders/AirEngine'
import AirEngineEnclosed from './placeholders/AirEngineEnclosed'
import SeaEngine from './placeholders/SeaEngine'
import SeaEngineEnclosed from './placeholders/SeaEngineEnclosed'

interface EngineProps {
  name: string
  config: EngineType
}

const Engine = forwardRef<THREE.Group, EngineProps>(({ name, config: engineConfig }, ref) => {
  const { height, width, depth } = engineConfig
  const segments = 2

  const car = useCarStore((s) => s.activeCar)
  const carName = car.name
  const editTool = useCarStore((s) => s.editTool)
  const setCarEngineAttributes = useCarStore((s) => s.setCarEngineAttributes)

  const [active, setActive] = useState<THREE.Mesh | null>(null)
  const engineRef = useRef<THREE.Mesh>(null)

  const limit = (n: number, min = -1, max = 1) => Math.min(Math.max(n, min), max)

  const updateObjectPosition = () => {
    if (editTool === 'None' || !engineRef.current || !active) return
    const posX = limit(engineRef.current.position.x, -2.5, 2.5)
    const posY = limit(engineRef.current.position.y, 0, 2.5)
    const posZ = limit(engineRef.current.position.z, -2.5, 2.5)
    const pos: [number, number, number] = [posX, posY, posZ]
    const mirrorPos: [number, number, number] = [posX * -1, posY, posZ]
    const id = active.name

    // mirror pairs: 4/5, 7/8, 10/11, 13/14
    const mirrorMap: Record<string, string> = {
      '4': '5', '5': '4',
      '7': '8', '8': '7',
      '10': '11', '11': '10',
      '13': '14', '14': '13',
    }
    // engine id '3' maps to id '4' (Single Turbo quirk from original)
    if (id === '3') {
      setCarEngineAttributes('4', 'position', pos)
      return
    }
    setCarEngineAttributes(id, 'position', pos)
    if (mirrorMap[id]) {
      setCarEngineAttributes(mirrorMap[id], 'position', mirrorPos)
    }
  }

  const updateObjectScale = () => {
    if (editTool === 'None' || !engineRef.current || !active) return
    const scaleX = limit(engineRef.current.scale.x, 0.25, 1.2)
    const scaleY = limit(engineRef.current.scale.y, 0.25, 1.2)
    const scaleZ = limit(engineRef.current.scale.z, 0.25, 1.2)
    const scale: [number, number, number] = [scaleX, scaleY, scaleZ]
    const id = active.name

    const mirrorMap: Record<string, string> = {
      '4': '5', '5': '4',
      '7': '8', '8': '7',
      '10': '11', '11': '10',
      '13': '14', '14': '13',
    }
    setCarEngineAttributes(id, 'scale', scale)
    if (mirrorMap[id]) {
      setCarEngineAttributes(mirrorMap[id], 'scale', scale)
    }
  }

  const isEnv = (env: string) => engineConfig.environment === env

  return (
    <group ref={ref}>
      {active && editTool === 'Translate' && (
        <TransformControls object={active} mode="translate" onObjectChange={updateObjectPosition} />
      )}
      {active && editTool === 'Scale' && (
        <TransformControls object={active} mode="scale" onObjectChange={updateObjectScale} />
      )}

      <group visible={isEnv('Land')} scale={engineConfig.scale} position={engineConfig.position} rotation={engineConfig.rotation}>
        <LandEngine visible={carName === 'Car'} name={name} />
        <MotoEngine visible={carName === 'Bike'} name={name} />
        <TrikeEngine visible={carName === 'Trike'} name={name} />
      </group>

      <group visible={isEnv('Air')} scale={engineConfig.scale} position={engineConfig.position} rotation={engineConfig.rotation}>
        <AirEngine visible={carName.split(' ')[1] === 'Turbo'} name={name} />
        <AirEngineEnclosed visible={carName.split(' ')[1] === 'Stealth'} name={name} />
      </group>

      <group visible={isEnv('Sea')} scale={engineConfig.scale} position={engineConfig.position} rotation={engineConfig.rotation}>
        <SeaEngine visible={carName.split(' ')[1] === 'Outboard'} name={name} />
        <SeaEngineEnclosed visible={carName.split(' ')[1] === 'Inboard'} name={name} />
      </group>

      <mesh
        ref={engineRef}
        scale={engineConfig.scale}
        position={engineConfig.position}
        rotation={engineConfig.rotation}
        name={engineConfig.id}
        onPointerDown={(e) => {
          if (editTool !== 'Translate' && editTool !== 'Scale') return
          e.stopPropagation()
          setActive(e.object as THREE.Mesh)
        }}
      >
        <boxGeometry args={[width, height, depth, segments, segments, segments]} />
        <meshStandardMaterial color="white" opacity={0} transparent />
      </mesh>
    </group>
  )
})

Engine.displayName = 'Engine'
export default Engine
