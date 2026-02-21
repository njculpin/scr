import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'

export default function Model({ ...props }) {
  const group = useRef()
  const { nodes, materials } = useGLTF('/AirEngine.glb')
  return (
    <group ref={group} {...props}>
      <mesh
        geometry={nodes.engine.geometry}
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 0.1]}
        scale={0.6}
      >
        <meshStandardMaterial color={'gray'} envMapIntensity={2} />
      </mesh>
    </group>
  )
}

useGLTF.preload('/AirEngine.glb')
