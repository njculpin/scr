'use client'

import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import {
  OrbitControls,
  Environment,
  Lightformer,
  GizmoHelper,
  GizmoViewcube,
} from '@react-three/drei'
import useCarStore from '@/store/carStore'
import Body from './Body'
import Wheel from './Wheel'
import Engine from './Engine'

function CarGroup() {
  const car = useCarStore((s) => s.activeCar)
  const [wheels, setWheels] = useState(car.wheels)
  const [engines, setEngines] = useState(car.engines)

  useEffect(() => {
    setWheels(
      car.wheels
        .filter((w) => w.environment === car.environment)
        .filter((w) => w.name === car.name.split(' ')[0])
    )
  }, [car])

  useEffect(() => {
    setEngines(
      car.engines
        .filter((e) => e.environment === car.environment)
        .filter((e) => e.name === car.name)
    )
  }, [car])

  return (
    <group>
      <group>
        {car.bodies.map((body, i) => (
          <Body key={body.id} name={`${i}`} config={body} />
        ))}
      </group>
      <group>
        {wheels.map((wheel) => (
          <Wheel key={wheel.id} name={wheel.id} config={wheel} />
        ))}
      </group>
      <group>
        {engines.map((engine) => (
          <Engine key={engine.id} name={engine.id} config={engine} />
        ))}
      </group>
    </group>
  )
}

export default function CarScene() {
  return (
    <Canvas
      gl={{ antialias: true }}
      dpr={[1, 2]}
      camera={{ position: [-5, 5, 5], fov: 50 }}
      className="h-full w-full"
    >
      <OrbitControls makeDefault enableZoom={false} enablePan={false} />
      <color attach="background" args={['#ffffff']} />
      <hemisphereLight intensity={0.6} />
      <Suspense fallback={null}>
        <CarGroup />
        <Environment resolution={512}>
          {[-9, -6, -3, 0, 3, 6, 9].map((z) => (
            <Lightformer
              key={z}
              intensity={5}
              rotation-x={Math.PI / 2}
              position={[0, 4, z]}
              scale={[10, 1, 1]}
            />
          ))}
          <Lightformer intensity={5} rotation-y={Math.PI / 2} position={[-50, 2, 0]} scale={[100, 2, 1]} />
          <Lightformer intensity={5} rotation-y={-Math.PI / 2} position={[50, 2, 0]} scale={[100, 2, 1]} />
        </Environment>
      </Suspense>
      <GizmoHelper alignment="bottom-right" margin={[80, 80]}>
        <GizmoViewcube />
      </GizmoHelper>
    </Canvas>
  )
}
