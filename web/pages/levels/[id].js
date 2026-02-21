import { useRef, useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { Physics, Debug } from '@react-three/cannon'
import Block from '../../game/levels/models/block'
import { RadioGroup } from '@headlessui/react'
import { v4 as uuidv4 } from 'uuid'
import useStore from '../../game/store'

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function CreateLevel() {
  const mapDivisions = 30
  const gridSize = 5
  const mapSize = mapDivisions * gridSize
  const router = useRouter()
  const id = router.query.id
  const levels = useStore((state) => state.levels)
  const thisLevel = levels.find((x) => x.id === id)
  const actions = useStore((state) => state.actions)

  useEffect(() => {
    actions.fetchLevels()
  }, [actions])

  const colors = [
    {
      name: 'Black',
      bgColor: 'bg-neutral-700',
      selectedColor: 'ring-neutral-700',
      hex: '#404040',
    },
    {
      name: 'Heather Grey',
      bgColor: 'bg-gray-400',
      selectedColor: 'ring-gray-400',
      hex: '#9ca3af',
    },
    {
      name: 'White',
      bgColor: 'bg-gray-50',
      selectedColor: 'ring-gray-50',
      hex: '#f9fafb',
    },
    {
      name: 'Red',
      bgColor: 'bg-red-700',
      selectedColor: 'ring-red-700',
      hex: '#b91c1c',
    },
    {
      name: 'Orange',
      bgColor: 'bg-orange-600',
      selectedColor: 'ring-orange-600',
      hex: '#ea580c',
    },
    {
      name: 'Yellow',
      bgColor: 'bg-yellow-400',
      selectedColor: 'ring-yellow-400',
      hex: '#facc15',
    },
    {
      name: 'Green',
      bgColor: 'bg-green-500',
      selectedColor: 'ring-green-500',
      hex: '#22c55e',
    },
    {
      name: 'Cyan',
      bgColor: 'bg-cyan-500',
      selectedColor: 'ring-cyan-500',
      hex: '#06b6d4',
    },
    {
      name: 'Purple',
      bgColor: 'bg-purple-700',
      selectedColor: 'ring-purple-700',
      hex: '#7e22ce',
    },
    {
      name: 'Pink',
      bgColor: 'bg-pink-400',
      selectedColor: 'ring-pink-400',
      hex: '#f472b6',
    },
  ]
  const toolActions = [
    { id: null, name: 'None' },
    { id: 0, name: 'Draw' },
    { id: 1, name: 'Edit' },
    { id: 2, name: 'Delete' },
  ]

  const [selectedItemName, setSelectedItemName] = useState('')
  const [backRight, setBackRight] = useState(1)
  const [backLeft, setBackLeft] = useState(1)
  const [frontLeft, setFrontLeft] = useState(1)
  const [frontRight, setFrontRight] = useState(1)
  const [toolAction, setToolAction] = useState(toolActions[0])
  const [selectedColor, setSelectedColor] = useState(colors[0])

  const saveLevel = async () => {
    await actions.updateLevel(thisLevel)
  }

  const updateLevel = async () => {
    console.log('update', selectedItemName)
    if (selectedItemName) {
      return actions.editLevelItem(id, {
        name: selectedItemName,
        frontLeft: frontLeft,
        frontRight: frontRight,
        backLeft: backLeft,
        backRight: backRight,
        color: selectedColor.hex,
      })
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
        if (intersect.object.name === 'ground' && toolAction === 'Draw') {
          const highlightPos = highlight.current.position
          const objectExists = thisLevel.items.filter(function (object) {
            return (
              object.position[0] === highlightPos.x &&
              object.position[2] === highlightPos.z
            )
          })
          actions.addLevelItem(id, {
            name: `block_${uuidv4()}`,
            frontLeft: frontLeft,
            frontRight: frontRight,
            backLeft: backLeft,
            backRight: backRight,
            position: [
              highlightPos.x,
              objectExists.length + gridSize / 2,
              highlightPos.z,
            ],
            rotation: [0, 0, 0],
            color: selectedColor.hex,
          })
        }
        if (
          intersect.object.name.split('_')[0] === 'block' &&
          toolAction === 'Edit'
        ) {
          setSelectedItemName(intersect.object.name)
          setBackLeft(intersect.object.backLeft)
          setBackRight(intersect.object.backRight)
          setFrontLeft(intersect.object.frontLeft)
          setFrontRight(intersect.object.frontRight)
          setSelectedColor(colors.find((x) => x.hex === intersect.object.color))
        }
      })
    }

    const handleBlockClick = (e) => {
      if (toolAction === 'Delete') {
        actions.removeLevelItem(id, e.eventObject.name)
      }
    }

    const exit = async () => {
      return router.push('/levels')
    }

    return (
      <group>
        <OrbitControls enabled={true} makeDefault />
        <color attach="background" args={['#ffffff']} />
        <ambientLight intensity={0.4} color={'#ffffff'} />
        <directionalLight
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
          <meshBasicMaterial attach="material" color={'red'} doubleSided />
        </mesh>
        <mesh
          name="highlight"
          ref={highlight}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0.5, 0, 0.5]}
        >
          <planeBufferGeometry args={[gridSize, gridSize]} />
          <meshBasicMaterial
            attach="material"
            visible={toolAction === 'Draw'}
            color={selectedColor.hex}
            doubleSided
          />
        </mesh>
        <Debug>
          <gridHelper args={[mapSize, mapDivisions]} />
          {thisLevel?.items &&
            thisLevel.items.length > 0 &&
            thisLevel.items.map((key, index) => {
              return (
                <Block
                  key={index}
                  name={key.name}
                  frontLeft={key.frontLeft}
                  frontRight={key.frontRight}
                  backLeft={key.backLeft}
                  backRight={key.backRight}
                  position={key.position}
                  rotation={key.rotation}
                  color={key.color}
                  onClick={(e) => handleBlockClick(e)}
                />
              )
            })}
        </Debug>
      </group>
    )
  }

  const handleExit = () => {
    router.push(`/`)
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
          <Level selectedColor={selectedColor} toolAction={toolAction} id={0} />
        </Physics>
      </Canvas>
      <div className="fixed bottom-16 left-20 grid grid-cols-1 gap-4">
        <button
          onClick={() => saveLevel()}
          className="border rounded-full shadow-sm px-4 py-2 bg-white"
        >
          Save
        </button>
        <button
          onClick={() => handleExit()}
          className="border rounded-full shadow-sm px-4 py-2 bg-white"
        >
          Exit
        </button>
      </div>
      <div className="fixed bottom-16 right-16 ">
        <div className="border p-8 bg-white">
          <div className="flex flex-row">
            {toolAction === 'Draw' && (
              <div className="mr-8 p-2">
                <div className="grid grid-cols-1 gap-2 mt-4">
                  <div>
                    <label
                      htmlFor="front left"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Front Left Height
                    </label>
                    <div className="mt-1">
                      <input
                        type="number"
                        name="frontLeft"
                        id="frontLeft"
                        min={-gridSize}
                        max={gridSize * 8}
                        step={0.1}
                        value={frontLeft}
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                        placeholder="1"
                        onChange={(e) => setFrontLeft(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="front left"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Front Right Height
                    </label>
                    <div className="mt-1">
                      <input
                        type="number"
                        name="frontRight"
                        id="frontRight"
                        min={-gridSize}
                        max={gridSize * 8}
                        step={0.1}
                        value={frontRight}
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                        placeholder="1"
                        onChange={(e) => setFrontRight(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="back left"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Back Left Height
                    </label>
                    <div className="mt-1">
                      <input
                        type="number"
                        name="backLeft"
                        id="backLeft"
                        min={-gridSize}
                        max={gridSize * 8}
                        step={0.1}
                        value={backLeft}
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                        placeholder="1"
                        onChange={(e) => setBackLeft(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="end"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Back Right Height
                    </label>
                    <div className="mt-1">
                      <input
                        type="number"
                        name="backRight"
                        id="backRight"
                        min={-gridSize}
                        max={gridSize * 8}
                        step={0.1}
                        value={backRight}
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                        placeholder="1"
                        onChange={(e) => setBackRight(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
            {toolAction === 'Draw' && (
              <RadioGroup
                value={selectedColor}
                onChange={setSelectedColor}
                className="mr-8 p-2"
              >
                <label
                  htmlFor="Ramp"
                  className="block text-sm font-medium text-gray-700 pb-2"
                >
                  Block Color
                </label>
                <span className="grid grid-cols-1 gap-2">
                  {colors.map((color) => (
                    <RadioGroup.Option
                      key={color.name}
                      value={color}
                      className={({ active, checked }) =>
                        classNames(
                          color.selectedColor,
                          active && checked ? 'ring ring-offset-1' : '',
                          !active && checked ? 'ring-2' : '',
                          '-m-0.5 relative p-0.5 rounded-full flex items-center justify-center cursor-pointer focus:outline-none',
                        )
                      }
                    >
                      <RadioGroup.Label as="span" className="sr-only">
                        {color.name}
                      </RadioGroup.Label>
                      <span
                        aria-hidden="true"
                        className={classNames(
                          color.bgColor,
                          'h-8 w-8 border border-black border-opacity-10 rounded-full',
                        )}
                      />
                    </RadioGroup.Option>
                  ))}
                </span>
              </RadioGroup>
            )}
            {toolAction === 'Edit' && (
              <div className="mr-8 p-2">
                <div className="grid grid-cols-1 gap-2 mt-4">
                  <div>
                    <label
                      htmlFor="front left"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Front Left Height
                    </label>
                    <div className="mt-1">
                      <input
                        type="number"
                        name="frontLeft"
                        id="frontLeft"
                        min={-gridSize}
                        max={gridSize * 4}
                        step={0.1}
                        value={frontLeft}
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                        placeholder="1"
                        onChange={(e) => setFrontLeft(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="front left"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Front Right Height
                    </label>
                    <div className="mt-1">
                      <input
                        type="number"
                        name="frontRight"
                        id="frontRight"
                        min={-gridSize}
                        max={gridSize * 4}
                        step={0.1}
                        value={frontRight}
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                        placeholder="1"
                        onChange={(e) => setFrontRight(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="back left"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Back Left Height
                    </label>
                    <div className="mt-1">
                      <input
                        type="number"
                        name="backLeft"
                        id="backLeft"
                        min={-gridSize}
                        max={gridSize * 4}
                        step={0.1}
                        value={backLeft}
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                        placeholder="1"
                        onChange={(e) => setBackLeft(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="end"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Back Right Height
                    </label>
                    <div className="mt-1">
                      <input
                        type="number"
                        name="backRight"
                        id="backRight"
                        min={-gridSize}
                        max={gridSize * 4}
                        step={0.1}
                        value={backRight}
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                        placeholder="1"
                        onChange={(e) => setBackRight(e.target.value)}
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => updateLevel()}
                    className="border rounded-full shadow-sm px-4 py-2 bg-white"
                  >
                    Save
                  </button>
                </div>
              </div>
            )}
            {toolAction === 'Edit' && (
              <RadioGroup
                value={selectedColor}
                onChange={setSelectedColor}
                className="mr-8 p-2"
              >
                <label
                  htmlFor="Ramp"
                  className="block text-sm font-medium text-gray-700 pb-2"
                >
                  Block Color
                </label>
                <span className="grid grid-cols-1 gap-2">
                  {colors.map((color) => (
                    <RadioGroup.Option
                      key={color.name}
                      value={color}
                      className={({ active, checked }) =>
                        classNames(
                          color.selectedColor,
                          active && checked ? 'ring ring-offset-1' : '',
                          !active && checked ? 'ring-2' : '',
                          '-m-0.5 relative p-0.5 rounded-full flex items-center justify-center cursor-pointer focus:outline-none',
                        )
                      }
                    >
                      <RadioGroup.Label as="span" className="sr-only">
                        {color.name}
                      </RadioGroup.Label>
                      <span
                        aria-hidden="true"
                        className={classNames(
                          color.bgColor,
                          'h-8 w-8 border border-black border-opacity-10 rounded-full',
                        )}
                      />
                    </RadioGroup.Option>
                  ))}
                </span>
              </RadioGroup>
            )}
            <fieldset>
              <legend className="text-lg font-medium text-gray-900">
                Actions
              </legend>
              <div className="mt-4 border-t border-b border-gray-200 divide-y divide-gray-200">
                {toolActions.map((side, sideIdx) => (
                  <div key={sideIdx} className="relative flex items-start py-4">
                    <div className="min-w-0 flex-1 text-sm">
                      <label
                        htmlFor={side.id}
                        className="font-medium text-gray-700 select-none"
                      >
                        {side.name}
                      </label>
                    </div>
                    <div className="ml-3 flex items-center h-5">
                      <input
                        id={side.id}
                        name="toolAction"
                        type="radio"
                        defaultChecked={side.id === null}
                        onChange={() => setToolAction(side.name)}
                        className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </fieldset>
          </div>
        </div>
      </div>
    </div>
  )
}
