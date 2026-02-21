import React, { Fragment, useEffect, useState, StrictMode, useRef } from 'react'
import { useRouter } from 'next/router'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Dialog, Transition } from '@headlessui/react'
import * as THREE from 'three'
import { Physics } from '@react-three/cannon'
import { v4 as uuidv4 } from 'uuid'
import TownCenter from '../../game/levels/models/TownCenter'
import useStore from '../../game/store'
import Checkout from '../../components/levels/checkout'
import { useAuth } from '../../context/auth'
import { useMint } from '../../context/mint'

export default function CreateLevel() {
  const auth = useAuth()
  const minter = useMint()

  const mapDivisions = 50
  const gridSize = 1
  const mapSize = mapDivisions * gridSize
  const router = useRouter()
  const levels = useStore((state) => state.levels)
  const actions = useStore((state) => state.actions)
  const [x, setX] = useState(0)
  const [z, setZ] = useState(0)
  const [minElevation, setMinElevation] = useState(0)
  const [maxElevation, setMaxElevation] = useState(5)
  const [elevation, setElevation] = useState(0)

  const [items, setItems] = useState([])

  useEffect(() => {
    actions.fetchLevels()
  }, [actions])

  useEffect(() => {
    setItems([
      ...levels.map(function (x) {
        return { ...x, color: getColor(`${x.elevation}`) }
      }),
    ])
  }, [levels])

  const getColor = (h) => {
    switch (h) {
      case '0':
        return '#52B3C9'
      case '0.5':
        return '#DECDBE'
      case '1':
        return '#AA9881'
      case '1.5':
        return '#87706B'
      case '2':
        return '#82994C'
      case '2.5':
        return '#407122'
      case '3':
        return '#394C42'
      case '3.5':
        return '#7A6053'
      case '4':
        return '#818B99'
      case '4.5':
        return '#959D9B'
      case '5':
        return '#E6EEF1'
      default:
        return '#52B3C9'
    }
  }

  const handleElevation = (e) => {
    setElevation(e)
    const currentItem = items.find((x) => x.new)
    if (currentItem) {
      currentItem.elevation = e
      const otherItems = items.filter((x) => x.id !== currentItem.id)
      setItems([...otherItems, { ...currentItem }])
    }
  }

  function Level() {
    const base = useRef()
    const highlight = useRef()
    let intersects
    useFrame(({ mouse, raycaster, scene, camera }) => {
      raycaster.setFromCamera(mouse, camera)
      intersects = raycaster.intersectObjects(scene.children)
      intersects.forEach(function (intersect) {
        if (intersect.object.name === 'ground') {
          const highlightPos = new THREE.Vector3()
            .copy(intersect.point)
            .floor()
            .addScalar(0.5)
          highlight.current.position.set(highlightPos.x, 0, highlightPos.z)
        }
      })
    })

    const setCubePosition = (e) => {
      intersects.forEach(function (intersect) {
        if (intersect.object.name === 'ground') {
          const highlightPos = highlight.current.position
          const alreadyNew = items.find((x) => x.new)
          if (!alreadyNew) {
            setElevation(0)
            setItems([
              ...items,
              {
                new: true,
                id: uuidv4(),
                x: highlightPos.x,
                z: highlightPos.z,
                elevation: 0,
              },
            ])
            setMaxElevation(5)
            setMinElevation(0)
            setX(highlightPos.x)
            setZ(highlightPos.z)
          } else {
            const newItems = items.filter((x) => x.id !== alreadyNew.id)
            setElevation(0)
            setItems([...newItems])
          }
        }
      })
    }

    const getColor = (h) => {
      switch (h) {
        case '0':
          return '#52B3C9'
        case '0.5':
          return '#DECDBE'
        case '1':
          return '#AA9881'
        case '1.5':
          return '#87706B'
        case '2':
          return '#82994C'
        case '2.5':
          return '#407122'
        case '3':
          return '#394C42'
        case '3.5':
          return '#7A6053'
        case '4':
          return '#818B99'
        case '4.5':
          return '#959D9B'
        case '5':
          return '#E6EEF1'
        default:
          return '#52B3C9'
      }
    }

    return (
      <group>
        <OrbitControls enabled={true} makeDefault />
        <color attach="background" args={['#ffffff']} />
        <ambientLight intensity={0.4} color={'#ffffff'} />
        <directionalLight
          color={'#ffffff'}
          position={[50, 100, 50]}
          intensity={1.5}
          shadow-bias={-0.001}
          shadow-mapSize={[4096, 4096]}
          shadow-camera-left={-150}
          shadow-camera-right={150}
          shadow-camera-top={150}
          shadow-camera-bottom={-150}
        />
        <mesh
          name="ground"
          ref={base}
          rotation={[-Math.PI / 2, 0, 0]}
          visible={false}
          onPointerDown={(e) => setCubePosition(e)}
        >
          <planeBufferGeometry args={[mapSize, mapSize]} />
          <meshBasicMaterial attach="material" doubleSided />
        </mesh>
        <mesh
          name="highlight"
          ref={highlight}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0.5, 0, 0.5]}
        >
          <planeBufferGeometry args={[gridSize, gridSize]} />
          <meshBasicMaterial attach="material" doubleSided color={'white'} />
        </mesh>
        <gridHelper args={[mapSize, mapDivisions]} />
        {items &&
          items.length > 0 &&
          items.map((item, index) => {
            if (!item.new) {
              return (
                <mesh
                  key={index}
                  position={[item.x, item.elevation / 2, item.z]}
                >
                  <boxGeometry args={[1, item.elevation, 1]} />
                  <meshStandardMaterial color={item.color} />
                </mesh>
              )
            } else {
              return (
                <mesh
                  key={index}
                  position={[item.x, item.elevation / 2, item.z]}
                >
                  <boxGeometry args={[1, item.elevation, 1]} />
                  <meshStandardMaterial color={getColor(item.elevation)} />
                </mesh>
              )
            }
          })}
      </group>
    )
  }

  const handleExit = () => {
    router.push(`/`)
  }

  const [openCheckout, setOpenCheckout] = useState(false)

  const buy = () => {
    return setOpenCheckout(true)
  }

  return (
    <div className="h-screen w-screen">
      <Canvas
        className="h-screen w-screen fixed top-0 right-0 bottom-0 left-0"
        camera={{ position: [-5, 5, 3], rotation: [0, 0, 180], fov: 60 }}
        shadows
        dpr={[1, 2]}
      >
        <Physics>
          <Level />
        </Physics>
      </Canvas>
      <div className="fixed bottom-16 left-20 grid grid-cols-1 gap-4">
        <button
          onClick={() => handleExit()}
          className="border rounded-full shadow-sm px-4 py-2 bg-white"
        >
          Exit
        </button>
      </div>
      <div className="bottom-8 right-0 fixed bg-white m-4">
        <div className="p-4">
          <label
            htmlFor="end"
            className="block text-sm font-medium text-gray-700"
          >
            Elevation
          </label>
          <div className="mt-1">
            <input
              type="number"
              name="elevation"
              id="elevation"
              min={minElevation}
              max={maxElevation}
              step={0.5}
              value={elevation}
              className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
              placeholder="1"
              onChange={(e) => handleElevation(e.target.value)}
            />
          </div>
        </div>
        <div className="p-8 grid grid-cols-1 gap-2">
          <button
            onClick={() => buy()}
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium shadow-sm text-white bg-polygonpurple hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            5 MATIC - Buy Now
          </button>
        </div>
      </div>
      <Transition.Root show={openCheckout} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={setOpenCheckout}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
          </Transition.Child>

          <div className="fixed inset-0 z-10 overflow-y-auto">
            <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                enterTo="opacity-100 translate-y-0 sm:scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              >
                <Dialog.Panel className="relative transform overflow-hidden rounded-lg bg-white p-4 text-left shadow-lg transition-all sm:my-8 sm:w-full sm:max-w-5xl sm:p-6">
                  <Checkout
                    auth={auth}
                    minter={minter}
                    router={router}
                    x={x}
                    z={z}
                    elevation={elevation}
                    setOpenCheckout={setOpenCheckout}
                  />
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition.Root>
    </div>
  )
}
