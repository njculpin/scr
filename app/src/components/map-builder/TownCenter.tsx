'use client'

import { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import type { ThreeElements } from '@react-three/fiber'

export default function TownCenter(props: ThreeElements['group']) {
  const group = useRef<THREE.Group>(null)
  const { nodes, materials } = useGLTF('/models/TownCenter.glb') as unknown as {
    nodes: { Cube: THREE.Mesh }
    materials: { Material: THREE.Material }
  }

  return (
    <group ref={group} {...props} dispose={null} scale={0.5}>
      <mesh geometry={nodes.Cube.geometry} material={materials.Material} />
    </group>
  )
}

useGLTF.preload('/models/TownCenter.glb')
