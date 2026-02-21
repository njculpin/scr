import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'

export default function Model({ ...props }) {
  const group = useRef()
  const { nodes, materials } = useGLTF('/SeaEngine.glb')
  return (
    <group ref={group} {...props}>
      <mesh
        geometry={nodes.SeaFair.geometry}
        position={[0, -0.85, -0.2]}
        scale={0.1}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial color={'gray'} envMapIntensity={2} />
      </mesh>
    </group>
  )
}

useGLTF.preload('/SeaEngine.glb')
