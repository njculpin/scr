import React, { Suspense, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Sky } from '@react-three/drei'
import Land from '../components/Land'
import Footer from '../components/footer'

function ScrollContainer({ scroll, children }) {
  const { viewport } = useThree()
  const group = useRef()
  useFrame((state, delta) => {
    group.current.position.y = THREE.MathUtils.damp(
      group.current.position.y,
      viewport.height * scroll.current,
      10,
      delta,
    )
  })
  return <group ref={group}>{children}</group>
}

function Scene() {
  const viewport = useThree((state) => state.viewport)
  const pos = -viewport.height
  const scale = 0.5
  return (
    <>
      <Land
        position={[viewport.width / 2 - 1.2, pos - 1.8, -2]}
        rotation={[0, -45, 0]}
        scale={scale}
      />
    </>
  )
}

function KeyLight({ brightness, color }) {
  return (
    <directionalLight
      color={color}
      intensity={brightness}
      position={[-10, 0, 5]}
      lookAt={[0, 0, 0]}
      penumbra={1}
      castShadow
    />
  )
}
function FillLight({ brightness, color }) {
  return (
    <directionalLight
      intensity={brightness}
      color={color}
      position={[10, 1, 10]}
      lookAt={[0, 0, 0]}
      penumbra={2}
      castShadow
    />
  )
}

function RimLight({ brightness, color }) {
  return (
    <directionalLight
      intensity={brightness}
      color={color}
      position={[10, 4, -10]}
      rotation={[0, 180, 0]}
      castShadow
    />
  )
}

export default function Home() {
  const scrollRef = useRef()
  const scroll = useRef(0)
  return (
    <>
      <div className="w-screen h-screen bg-white">
        <Canvas
          shadows
          onCreated={(state) => state.events.connect(scrollRef.current)}
          camera={{
            fov: 35,
          }}
        >
          <Suspense fallback={null}>
            <hemisphereLight intensity={0.45} />
            <Sky />
            <KeyLight brightness={1.5} color={'red'} />
            <FillLight brightness={0.5} color={'blue'} />
            <RimLight brightness={0.5} color={'green'} />
            <ScrollContainer scroll={scroll}>
              <Scene />
            </ScrollContainer>
          </Suspense>
        </Canvas>
        <div
          ref={scrollRef}
          onScroll={(e) => {
            scroll.current =
              e.target.scrollTop / (e.target.scrollHeight - window.innerHeight)
          }}
          className="h-screen w-screen absolute overflow-y-auto top-0 left-0"
        >
          <div className="h-screen">
            <div className="flex flex-col justify-center items-center">
              <div className="mx-auto w-full max-w-7xl pt-16 pb-20 text-center lg:py-48 lg:text-left">
                <div className="px-4 sm:px-8 lg:w-1/2 xl:pr-16  bg-white p-8 shadow-md">
                  <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
                    <span className="block xl:inline">Sunset City</span>{' '}
                    <span className="block text-gatered xl:inline">Racers</span>
                  </h1>
                  <p className="mx-auto mt-3 max-w-md text-lg text-gray-500 sm:text-xl md:mt-5 md:max-w-3xl">
                    A top down action racing game built by your imagination.
                    Inspired and built by a few developers who brought you {''}
                    <a
                      href={
                        'https://www.youtube.com/watch?v=lSPX6plrdG8&lc=UgzoRCLfrvxKsOKN2z14AaABAg'
                      }
                      alt={'Vector City Racers'}
                      target={'_blank'}
                      rel="noreferrer"
                      className="underline text-gatered font-bold"
                    >
                      Vector City Racers.
                    </a>
                  </p>
                  <div className="mt-10 sm:flex sm:justify-center lg:justify-start">
                    <div className="rounded-md shadow">
                      <a
                        href={'https://learn.sunsetcityracers.com/'}
                        alt={'learn'}
                        target={'_blank'}
                        rel="noreferrer"
                        className="flex w-full items-center justify-center border border-transparent bg-gatered px-8 py-3 text-base font-medium text-white hover:bg-gatereddark md:py-4 md:px-10 md:text-lg"
                      >
                        Learn More
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    </>
  )
}
