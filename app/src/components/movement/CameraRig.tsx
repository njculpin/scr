'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface CameraRigProps {
  chassisRef: React.RefObject<THREE.Object3D | null>
}

export default function CameraRig({ chassisRef }: CameraRigProps): null {
  const offset    = useRef(new THREE.Vector3())
  const targetPos = useRef(new THREE.Vector3())

  useFrame(({ camera }) => {
    if (!chassisRef.current) return
    const pos  = chassisRef.current.position
    const quat = chassisRef.current.quaternion

    offset.current.set(0, 3, 8).applyQuaternion(quat)
    targetPos.current.copy(pos).add(offset.current)
    camera.position.lerp(targetPos.current, 0.05)
    camera.lookAt(pos)
  })

  return null
}
