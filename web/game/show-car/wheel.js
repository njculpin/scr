import React, { forwardRef, useState, useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { TransformControls, Select } from '@react-three/drei'
import useStore from '../../game/store'

const Wheel = forwardRef(({ ...props }, ref) => {
  const wheelConfig = props.config
  const radius = wheelConfig.radius
  const width = wheelConfig.width
  const radialSegments = 22
  return (
    <group ref={ref}>
      <group
        rotation={wheelConfig.rotation}
        position={wheelConfig.position}
        scale={wheelConfig.scale}
      >
        <mesh receiveShadow>
          <cylinderGeometry args={[radius, radius, width, radialSegments]} />
          <meshStandardMaterial color={'black'} envMapIntensity={2} />
        </mesh>
      </group>
    </group>
  )
})
Wheel.displayName = 'Wheel'
export default Wheel
