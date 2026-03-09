'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Physics } from '@react-three/cannon'
import * as THREE from 'three'
import type { ThreeEvent } from '@react-three/fiber'
import useMapStore from '@/store/mapStore'
import Block from './Block'
import type { LevelBlock, ToolAction } from '@/types/map'

export interface MapSceneProps {
  toolAction: ToolAction
  selectedColor: string
  frontLeft: number
  frontRight: number
  backLeft: number
  backRight: number
  onBlockSelected: (block: LevelBlock) => void
}

const MAP_DIVISIONS = 30
const GRID_SIZE = 5
const MAP_SIZE = MAP_DIVISIONS * GRID_SIZE

function Level({
  toolAction,
  selectedColor,
  frontLeft,
  frontRight,
  backLeft,
  backRight,
  onBlockSelected,
}: MapSceneProps) {
  const highlightRef = useRef<THREE.Mesh>(null)
  const intersectsRef = useRef<THREE.Intersection[]>([])

  const activeLevelId = useMapStore((s) => s.activeLevelId)
  const levels        = useMapStore((s) => s.levels)
  const addLevelItem  = useMapStore((s) => s.addLevelItem)
  const removeLevelItem = useMapStore((s) => s.removeLevelItem)

  const thisLevel = levels.find((x) => x.id === activeLevelId)

  useFrame(({ mouse, raycaster, scene, camera }) => {
    raycaster.setFromCamera(mouse, camera)
    intersectsRef.current = raycaster.intersectObjects(scene.children, true)
    const groundHit = intersectsRef.current.find((i) => i.object.name === 'ground')
    if (groundHit && highlightRef.current) {
      const p = new THREE.Vector3().copy(groundHit.point).floor().addScalar(0.5)
      highlightRef.current.position.set(p.x, 0, p.z)
      highlightRef.current.visible = toolAction === 'Draw'
    } else if (highlightRef.current) {
      highlightRef.current.visible = false
    }
  })

  const handlePointerDown = () => {
    intersectsRef.current.forEach((intersect) => {
      if (intersect.object.name === 'ground' && toolAction === 'Draw') {
        const highlightPos = highlightRef.current!.position
        const objectExists =
          thisLevel?.items.filter(
            (obj) => obj.position[0] === highlightPos.x && obj.position[2] === highlightPos.z,
          ) ?? []
        addLevelItem(activeLevelId, {
          name: `block_${crypto.randomUUID()}`,
          frontLeft,
          frontRight,
          backLeft,
          backRight,
          position: [highlightPos.x, objectExists.length + GRID_SIZE / 2, highlightPos.z],
          rotation: [0, 0, 0],
          color: selectedColor,
        })
      }
      if (intersect.object.name.startsWith('block_') && toolAction === 'Edit') {
        const block = thisLevel?.items.find((x) => x.name === intersect.object.name)
        if (block) onBlockSelected(block)
      }
    })
  }

  const handleBlockClick = (e: ThreeEvent<MouseEvent>) => {
    if (toolAction === 'Delete') {
      removeLevelItem(activeLevelId, e.eventObject.name)
    }
  }

  return (
    <group>
      <OrbitControls enabled makeDefault />
      <color attach="background" args={['#ffffff']} />
      <ambientLight intensity={0.4} color="#ffffff" />
      <directionalLight
        position={[50, 100, 50]}
        intensity={1.5}
        castShadow
        shadow-bias={-0.001}
        shadow-mapSize-width={4096}
        shadow-mapSize-height={4096}
        shadow-camera-left={-150}
        shadow-camera-right={150}
        shadow-camera-top={150}
        shadow-camera-bottom={-150}
      />
      <mesh
        name="ground"
        rotation={[-Math.PI / 2, 0, 0]}
        visible={false}
        onPointerDown={handlePointerDown}
      >
        <planeGeometry args={[MAP_SIZE, MAP_SIZE]} />
        <meshBasicMaterial attach="material" color="red" />
      </mesh>
      <mesh
        name="highlight"
        ref={highlightRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -9999, 0]}
        visible={false}
      >
        <planeGeometry args={[GRID_SIZE, GRID_SIZE]} />
        <meshBasicMaterial attach="material" color={selectedColor} />
      </mesh>
      <gridHelper args={[MAP_SIZE, MAP_DIVISIONS]} />
      {thisLevel?.items.map((block, index) => (
        <Block key={index} {...block} onClick={handleBlockClick} />
      ))}
    </group>
  )
}

export default function MapScene(props: MapSceneProps) {
  return (
    <Canvas
      style={{ position: 'fixed', top: 0, right: 0, bottom: 0, left: 0 }}
      camera={{ position: [-5, 5, 3], fov: 60 }}
      shadows
      dpr={[1, 2]}
    >
      <Physics>
        <Level {...props} />
      </Physics>
    </Canvas>
  )
}
