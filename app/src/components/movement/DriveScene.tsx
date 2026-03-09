'use client'

import { useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Physics } from '@react-three/cannon'
import * as THREE from 'three'
import Track from './Track'
import Vehicle from './Vehicle'
import CameraRig from './CameraRig'

export default function DriveScene() {
  const chassisRef = useRef<THREE.Object3D>(null)

  return (
    <Canvas
      style={{ position: 'fixed', inset: 0 }}
      camera={{ position: [0, 5, 15], fov: 60 }}
      shadows
      dpr={[1, 2]}
    >
      <Physics gravity={[0, -9.82, 0]}>
        <color attach="background" args={['#87CEEB']} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[50, 50, 50]} castShadow />
        <Track />
        <Vehicle chassisRef={chassisRef} />
        <CameraRig chassisRef={chassisRef} />
      </Physics>
    </Canvas>
  )
}
