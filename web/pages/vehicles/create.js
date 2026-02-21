import React, { useState, StrictMode } from 'react'
// import Link from "next/link";
import { HomeIcon } from '@heroicons/react/20/solid'
import Image from 'next/image'
import { Canvas } from '@react-three/fiber'
import Editor from '../../components/editor'
// import { Dialog, Transition } from "@headlessui/react";
import useStore from '../../game/store'
import { RadioGroup } from '@headlessui/react'
import { Perf } from 'r3f-perf'
// import Checkout from "../../components/vehicles/checkout-form";
// import { useRouter } from "next/router";
// import { useAuth } from "../../context/auth";
// import { useMint } from "../../context/mint";
// import { utils } from "ethers";

const pages = [
  { name: 'Vehicles', href: '/vehicles', current: false },
  { name: 'Create', href: '/vehicles/create', current: true },
]
const environments = [
  {
    id: 1,
    title: 'Air',
    image: '/select_air.svg',
  },
  {
    id: 2,
    title: 'Land',
    image: '/select_land.svg',
  },
  {
    id: 3,
    title: 'Sea',
    image: '/select_sea.svg',
  },
]
const toolOptions = [
  {
    id: 1,
    name: 'Translate',
  },
  {
    id: 2,
    name: 'Scale',
  },
  {
    id: 3,
    name: 'Paint',
  },
  {
    id: 4,
    name: 'Config',
  },
]
const colors = [
  {
    name: 'Stone 700',
    bgColor: 'bg-stone-700',
    selectedColor: 'ring-stone-700',
    hex: '#44403c',
  },
  {
    name: 'Stone 500',
    bgColor: 'bg-stone-500',
    selectedColor: 'ring-stone-500',
    hex: '#78716c',
  },
  {
    name: 'Stone 300',
    bgColor: 'bg-stone-300',
    selectedColor: 'ring-stone-300',
    hex: '#d6d3d1',
  },
  {
    name: 'Red 700',
    bgColor: 'bg-red-700',
    selectedColor: 'ring-red-700',
    hex: '#b91c1c',
  },
  {
    name: 'Red 500',
    bgColor: 'bg-red-500',
    selectedColor: 'ring-red-500',
    hex: '#ef4444',
  },
  {
    name: 'Red 300',
    bgColor: 'bg-red-300',
    selectedColor: 'ring-red-300',
    hex: '#fca5a5',
  },
  {
    name: 'Amber 700',
    bgColor: 'bg-amber-700',
    selectedColor: 'ring-amber-700',
    hex: '#c2410c',
  },
  {
    name: 'Amber 500',
    bgColor: 'bg-amber-500',
    selectedColor: 'ring-amber-500',
    hex: '#f97316',
  },
  {
    name: 'Amber 300',
    bgColor: 'bg-amber-300',
    selectedColor: 'ring-amber-300',
    hex: '#fcd34d',
  },
  {
    name: 'Green 700',
    bgColor: 'bg-green-700',
    selectedColor: 'ring-green-700',
    hex: '#15803d',
  },
  {
    name: 'Green 500',
    bgColor: 'bg-green-500',
    selectedColor: 'ring-green-500',
    hex: '#22c55e',
  },
  {
    name: 'Green 300',
    bgColor: 'bg-green-300',
    selectedColor: 'ring-green-300',
    hex: '#bef264',
  },
  {
    name: 'Blue 700',
    bgColor: 'bg-blue-700',
    selectedColor: 'ring-blue-700',
    hex: '#1d4ed8',
  },
  {
    name: 'Blue 500',
    bgColor: 'bg-blue-500',
    selectedColor: 'ring-blue-500',
    hex: '#3b82f6',
  },
  {
    name: 'Blue 300',
    bgColor: 'bg-blue-300',
    selectedColor: 'ring-blue-300',
    hex: '#93c5fd',
  },
  {
    name: 'Purple 700',
    bgColor: 'bg-purple-700',
    selectedColor: 'ring-purple-700',
    hex: '#6d28d9',
  },
  {
    name: 'Purple 500',
    bgColor: 'bg-purple-500',
    selectedColor: 'ring-purple-500',
    hex: '#8b5cf6',
  },
  {
    name: 'Purple 300',
    bgColor: 'bg-purple-300',
    selectedColor: 'ring-purple-300',
    hex: '#c4b5fd',
  },
]
const landWheelOptions = [
  { id: 0, title: 'Bike' },
  { id: 1, title: 'Trike' },
  { id: 2, title: 'Car' },
]
const airEngineOptions = [
  { id: 0, title: 'Single Turbo' },
  { id: 1, title: 'Twin Turbo' },
  { id: 2, title: 'Single Stealth' },
  { id: 3, title: 'Twin Stealth' },
]
const seaEngineOptions = [
  { id: 0, title: 'Single Outboard' },
  { id: 1, title: 'Dual Outboard' },
  { id: 2, title: 'Single Inboard' },
  { id: 3, title: 'Dual Inboard' },
]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Create() {
  const debug = false

  // useEffect(() => {
  //   const checkNetwork = async () => {
  //     const provider = window.ethereum;
  //     if (!provider) {
  //       console.log("Metamask is not installed, please install!");
  //     } else {
  //       const maticChainId = utils.hexValue(137);
  //       const chainId = await provider.request({ method: "eth_chainId" });
  //       if (chainId === maticChainId) {
  //         console.log("correct network");
  //       } else {
  //         console.log("wrong network");
  //         try {
  //           await provider.request({
  //             method: "wallet_switchEthereumChain",
  //             params: [{ chainId: maticChainId }],
  //           });
  //           console.log("You have succefully switched to Polygon Network");
  //         } catch (switchError) {
  //           // This error code indicates that the chain has not been added to MetaMask.
  //           if (switchError.code === 4902) {
  //             console.log(
  //               "This network is not available in your metamask, please add it"
  //             );
  //             window.ethereum.request({
  //               method: "wallet_addEthereumChain",
  //               params: [
  //                 {
  //                   chainId: utils.hexValue(137),
  //                   rpcUrls: [`https://polygon-rpc.com/`],
  //                   chainName: "Matic Mainnet",
  //                   nativeCurrency: {
  //                     name: "MATIC",
  //                     symbol: "MATIC",
  //                     decimals: 18,
  //                   },
  //                   blockExplorerUrls: ["https://polygonscan.com/"],
  //                 },
  //               ],
  //             });
  //           }
  //           console.log("Failed to switch to the network");
  //         }
  //       }
  //       window.ethereum.on("chainChanged", (_chainId) =>
  //         window.location.reload()
  //       );
  //     }
  //   };
  //   checkNetwork();
  // }, []);

  // const router = useRouter();
  // const auth = useAuth();
  // const minter = useMint();

  const actions = useStore((state) => state.actions)
  const activeCar = useStore((state) => state.activeCar)

  /*
  MARK: START CONFIGURATION
  */
  const [selectedColor, setSelectedColor] = useState(colors[0])
  const [environment, setEnvironment] = useState(environments[1])
  const [landWheels, setLandWheels] = useState(landWheelOptions[2])
  const [airEngines, setAirEngine] = useState(airEngineOptions[0])
  const [seaEngines, setSeaEngines] = useState(seaEngineOptions[0])
  const [tools, setTools] = useState(toolOptions[0])

  // useEffect(() => {
  //   randomize();
  // }, []);

  // useEffect(() => {
  //   saveConfiguration();
  // }, [environment, landWheels, airEngines, seaEngines]);

  const handleSetLandWheels = (e) => {
    setLandWheels(e)
    actions.setCarAttribute({
      key: 'name',
      value: e.title,
    })
  }

  const handleSetAirEngines = (e) => {
    setAirEngine(e)
    actions.setCarAttribute({
      key: 'name',
      value: e.title,
    })
  }

  const handleSetSeaEngines = (e) => {
    setSeaEngines(e)
    actions.setCarAttribute({
      key: 'name',
      value: e.title,
    })
  }

  const handleSetEnvironment = (e) => {
    setEnvironment(e)
    actions.setCarAttribute({
      key: 'environment',
      value: e.title,
    })
  }

  const randomize = () => {
    actions.randomize()
    const numbers = [0, 1, 2]
    const numberOfNames = numbers[Math.floor(Math.random() * numbers.length)]
    const environment = environments[numberOfNames]
    handleSetEnvironment(environment)
    if (environment.title === 'Land') {
      let numberOfLand =
        landWheelOptions[Math.floor(Math.random() * landWheelOptions.length)]
      actions.setCarAttribute({
        key: 'name',
        value: numberOfLand.title,
      })
    }
    if (environment.title === 'Sea') {
      let numberOfSea =
        seaEngineOptions[Math.floor(Math.random() * seaEngineOptions.length)]
      actions.setCarAttribute({
        key: 'name',
        value: numberOfSea.title,
      })
    }
    if (environment.title === 'Air') {
      let numberOfAir =
        airEngineOptions[Math.floor(Math.random() * airEngineOptions.length)]
      actions.setCarAttribute({
        key: 'name',
        value: numberOfAir.title,
      })
    }
  }

  const saveConfiguration = () => {
    let usedEngines = activeCar.engines.filter(
      (x) =>
        x.name === activeCar.name && x.environment === activeCar.environment,
    )

    let remappedEngines = usedEngines.map(function (engine) {
      let scaleValues = usedEngines.map(
        (x) => x.scale[0] * x.scale[1] * x.scale[2],
      )
      let averageScale = scaleValues.reduce((pv, cv) => pv + cv, 0)
      let oppositeEngine = usedEngines.find((x) => x.id != engine.id)
      let distanceBetween = 0
      if (oppositeEngine) {
        distanceBetween = Math.abs(
          engine.position[0] - oppositeEngine.position[0],
        )
      }
      return {
        ...engine,
        handling: Math.round(
          (engine.handling / averageScale) * 2 + distanceBetween * 2,
        ),
        speed: Math.round(engine.speed * averageScale - distanceBetween),
        acceleration: Math.round(engine.acceleration * averageScale),
        mass: Math.round(engine.mass * averageScale),
      }
    })

    let usedWheels = activeCar.wheels.filter(
      (x) =>
        x.name === activeCar.name.split(' ')[0] &&
        x.environment === activeCar.environment,
    )

    let remappedWheels = usedWheels.map(function (wheel) {
      let values = usedWheels.map((x) => x.scale[0] * x.scale[1] * x.scale[2])

      let mass = wheel.mass
      let averageScale = values.reduce((pv, cv) => pv + cv, 0)
      mass = Math.round(wheel.mass * averageScale)

      let speed = wheel.speed
      let handling = wheel.handling
      let mirrorWheel = usedWheels.find(
        (x) => x.id != wheel.id && x.axis == wheel.axis,
      )
      if (mirrorWheel) {
        let axisLength = getDistanceBetweenTwoVectors(
          wheel.position,
          mirrorWheel.position,
        )
        handling = Math.round(wheel.handling + axisLength)
        speed = Math.round(wheel.speed - axisLength)
      }

      return {
        ...wheel,
        speed: speed,
        handling: handling,
        mass: mass,
      }
    })

    let remappedBodies = activeCar.bodies.map(function (body) {
      const one = [body.one[0], body.one[1], body.one[2]] // front left bottom
      const two = [body.two[0], body.two[1], body.two[2]] // front right bottom
      const three = [body.three[0], body.three[1], body.three[2]] // front left top
      const four = [body.four[0], body.four[1], body.four[2]] // front right top
      const five = [body.five[0], body.five[1], body.five[2]] // back right bottom
      const seven = [body.seven[0], body.seven[1], body.seven[2]] // back left bottom
      const six = [body.six[0], body.six[1], body.six[2]] // back right top
      const eight = [body.eight[0], body.eight[1], body.eight[2]] // back left top

      let area = Math.round(
        calculateArea(one, two, three) +
          calculateArea(four, two, three) +
          calculateArea(five, six, seven) +
          calculateArea(seven, six, seven) +
          calculateArea(one, seven, eight) +
          calculateArea(three, one, eight) +
          calculateArea(two, four, six) +
          calculateArea(five, five, six) +
          calculateArea(three, four, eight) +
          calculateArea(eight, four, six) +
          calculateArea(one, two, five) +
          calculateArea(eight, five, seven),
      )

      let frontWidth = getDistanceBetweenTwoVectors(one, two)
      let bodyLength = getDistanceBetweenTwoVectors(one, seven)
      let backWidth = getDistanceBetweenTwoVectors(seven, five)
      let backHeight = getDistanceBetweenTwoVectors(seven, eight)

      let speedOffset = 10 - frontWidth
      let speed = Math.round(body.speed + bodyLength + speedOffset)
      let handling = Math.round(body.handling + frontWidth + backWidth)
      let acceleration = Math.round(body.acceleration + backHeight)
      let mass = body.mass + area
      let brake = body.brake

      return {
        ...body,
        speed: speed,
        handling: handling,
        acceleration: acceleration,
        mass: mass,
        brake: brake,
      }
    })

    let allSpeed = remappedWheels
      .map((x) => x.speed)
      .concat(remappedEngines.map((x) => x.speed))
      .concat(remappedBodies.map((x) => x.speed))
    let totalSpeed = allSpeed.reduce((pv, cv) => pv + cv, 0)
    let offsetSpeed = 0
    if (activeCar.environment == 'Air') {
      offsetSpeed = totalSpeed * 5
    }
    if (activeCar.environment == 'Land') {
      offsetSpeed = totalSpeed * 4
    }
    if (activeCar.environment == 'Sea') {
      offsetSpeed = totalSpeed * 3
    }

    let allHandling = remappedWheels
      .map((x) => x.handling)
      .concat(remappedEngines.map((x) => x.handling))
      .concat(remappedBodies.map((x) => x.handling))
    let totalHandling = allHandling.reduce((pv, cv) => pv + cv, 0)

    let allAccelleration = remappedWheels
      .map((x) => x.acceleration)
      .concat(remappedEngines.map((x) => x.acceleration))
      .concat(remappedBodies.map((x) => x.acceleration))
    let totalAcceleration = allAccelleration.reduce((pv, cv) => pv + cv, 0)

    let allMass = remappedWheels
      .map((x) => x.mass)
      .concat(remappedEngines.map((x) => x.mass))
      .concat(remappedBodies.map((x) => x.mass))
    let totalMass = allMass.reduce((pv, cv) => pv + cv, 0)

    let allBrakes = remappedWheels
      .map((x) => x.brake)
      .concat(remappedEngines.map((x) => x.brake))
      .concat(remappedBodies.map((x) => x.brake))
    let totalBrake = allBrakes.reduce((pv, cv) => pv + cv, 0)

    let power =
      totalSpeed + totalHandling + totalAcceleration + totalMass + totalBrake

    actions.setCarAttribute({ key: 'speed', value: offsetSpeed })
    actions.setCarAttribute({ key: 'handling', value: totalHandling })
    actions.setCarAttribute({ key: 'acceleration', value: totalAcceleration })
    actions.setCarAttribute({ key: 'mass', value: totalMass })
    actions.setCarAttribute({ key: 'brake', value: totalBrake })
    actions.setCarAttribute({ key: 'power', value: power })
  }

  const calculateArea = (pointA, pointB, pointC) => {
    let base = getDistanceBetweenTwoVectors(pointA, pointB)
    let vectorbetweenAandB = getVectorBetweenTwoVectors(pointA, pointB)
    let height = getDistanceBetweenTwoVectors(vectorbetweenAandB, pointC)
    let area = (1 / 2) * base * height
    return area
  }

  const getVectorBetweenTwoVectors = (pointA, pointB) => {
    return [
      (pointA[0] + pointB[0]) / 2,
      (pointA[1] + pointB[1]) / 2,
      (pointA[2] + pointB[2]) / 2,
    ]
  }

  const getDistanceBetweenTwoVectors = (pointA, pointB) => {
    let dx = pointA[0] - pointB[0]
    let dy = pointA[1] - pointB[1]
    let dz = pointA[2] - pointB[2]
    return Math.sqrt(dx * dx + dy * dy + dz * dz)
  }

  const handleShowTools = (tool) => {
    setTools(tool)
    return actions.setEditTool(tool.name)
  }

  const handleSelectedPaintColor = (color) => {
    setSelectedColor(color)
    return actions.setSelectedPaintColor(color.hex)
  }

  return (
    <>
      <StrictMode>
        <div
          className="fixed top-0 left-0 h-full w-1/2 bg-white"
          aria-hidden="true"
        />
        <div
          className="fixed top-0 right-0 h-full w-1/2 bg-gray-50"
          aria-hidden="true"
        />
        <div className="relative flex min-h-screen flex-col">
          <div className="mx-auto w-full flex-grow lg:flex xl:px-8">
            <div className="min-w-0 flex-1 bg-white xl:flex">
              {/* Left sidebar & main wrapper */}
              <div className="min-w-0 flex-1 bg-white xl:flex">
                <div className=" bg-white xl:w-80 xl:flex-shrink-0">
                  <div className="h-full">
                    {/* Start left column area */}
                    <div
                      className=" relative h-full"
                      style={{ minHeight: '12rem' }}
                    >
                      <div className="h-full flex flex-col justify-between p-8">
                        <nav className="flex p-1" aria-label="Breadcrumb">
                          <ol
                            role="list"
                            className="flex space-x-4 rounded-md bg-white px-6 shadow"
                          >
                            <li className="flex">
                              <div className="flex items-center">
                                <a
                                  href="\"
                                  className="text-gray-400 hover:text-gray-500"
                                >
                                  <HomeIcon
                                    className="h-5 w-5 flex-shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span className="sr-only">Home</span>
                                </a>
                              </div>
                            </li>
                            {pages.map((page) => (
                              <li key={page.name} className="flex">
                                <div className="flex items-center">
                                  <svg
                                    className="h-full w-6 flex-shrink-0 text-gray-200"
                                    viewBox="0 0 24 44"
                                    preserveAspectRatio="none"
                                    fill="currentColor"
                                    xmlns="http://www.w3.org/2000/svg"
                                    aria-hidden="true"
                                  >
                                    <path d="M.293 0l22 22-22 22h1.414l22-22-22-22H.293z" />
                                  </svg>
                                  <a
                                    href={page.href}
                                    className="ml-4 text-sm font-medium text-gray-500 hover:text-gray-700"
                                    aria-current={
                                      page.current ? 'page' : undefined
                                    }
                                  >
                                    {page.name}
                                  </a>
                                </div>
                              </li>
                            ))}
                          </ol>
                        </nav>
                        <div>
                          <h1 className="font-medium text-gray-700 text-xl">
                            Base Stats
                          </h1>
                          <div className="text-gray-800 text-md font-bold my-1 grid grid-rows-5 w-full bg-gray-50 p-4 mb-8">
                            <div className="grid grid-cols-2 items-center border-b">
                              <h1>Speed</h1>
                              <h1 className="text-right">{activeCar.speed}</h1>
                            </div>
                            <div className="grid grid-cols-2 items-center border-b">
                              <h1>Handling</h1>
                              <h1 className="text-right">
                                {activeCar.handling}
                              </h1>
                            </div>
                            <div className="grid grid-cols-2 items-center border-b">
                              <h1>Acceleration</h1>
                              <h1 className="text-right">
                                {activeCar.acceleration}
                              </h1>
                            </div>
                            <div className="grid grid-cols-2 items-center border-b">
                              <h1>Mass</h1>
                              <h1 className="text-right">{activeCar.mass}</h1>
                            </div>
                            <div className="grid grid-cols-2 items-center border-b">
                              <h1>Brake</h1>
                              <h1 className="text-right">{activeCar.brake}</h1>
                            </div>
                            <div className="grid grid-cols-2 items-center border-b">
                              <h1>Power</h1>
                              <h1 className="text-right">{activeCar.power}</h1>
                            </div>
                          </div>
                          {/* <div className="space-y-4">
                            <button
                              className="w-full"
                              onClick={() => handleCheckout()}
                            >
                              <a className="bg-gatered flex flex-row items-center px-4 py-2">
                                <h1 className="text-xl tracking-tight font-bold text-white text-center w-full">
                                  Buy
                                </h1>
                              </a>
                            </button>
                          </div> */}
                        </div>
                      </div>
                      {/* <Transition.Root show={openCheckout} as={Fragment}>
                        <Dialog
                          as="div"
                          className="relative z-10"
                          onClose={setOpenCheckout}
                        >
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
                                    setOpenCheckout={setOpenCheckout}
                                  />
                                </Dialog.Panel>
                              </Transition.Child>
                            </div>
                          </div>
                        </Dialog>
                      </Transition.Root> */}
                    </div>
                    {/* End left column area */}
                  </div>
                </div>

                <div className="bg-white lg:min-w-0 lg:flex-1">
                  <div className="h-full py-6 px-4 sm:px-6 lg:px-8">
                    {/* Start main area*/}
                    <div
                      className="relative h-full"
                      style={{ minHeight: '36rem' }}
                    >
                      <Canvas
                        gl={{
                          antialias: true,
                        }}
                        dpr={[1, 2]}
                        camera={{ position: [-5, 5, 5], fov: 50 }}
                      >
                        {debug ? <Perf position={'top-left'} /> : <></>}
                        <Editor />
                      </Canvas>
                    </div>
                    {/* End main area */}
                  </div>
                </div>
              </div>

              <div className="bg-white pr-4 sm:pr-6 lg:flex-shrink-0 lg:pr-8 xl:pr-0">
                <div className="h-full py-6 pl-6 lg:w-80">
                  {/* Start right column area */}
                  <div
                    className=" relative h-full p-4"
                    style={{ minHeight: '12rem' }}
                  >
                    <div className="w-full">
                      <button
                        onClick={() => randomize()}
                        className="w-full my-4 shadow-lg bg-gradient-to-r from-purple-400 via-green-400 to-red-400 font-bold text-black text-xl px-4 py-2"
                      >
                        Random
                      </button>
                    </div>
                    <RadioGroup value={tools} onChange={handleShowTools}>
                      <RadioGroup.Label className="font-medium text-gray-700 text-xl">
                        Tools
                      </RadioGroup.Label>
                      <div className="grid grid-cols-2 gap-3">
                        {toolOptions.map((option) => (
                          <RadioGroup.Option
                            key={option.name}
                            value={option}
                            className={({ active, checked }) =>
                              classNames(
                                active
                                  ? 'ring-2 ring-offset-1 ring-blue-500'
                                  : '',
                                checked
                                  ? 'bg-gray-50 text-blue-500 border-transparent'
                                  : 'bg-blue-500 border-blue-200 text-white hover:bg-blue-500 shadow-lg',
                                'p-2 text-center w-full  font-bold',
                              )
                            }
                          >
                            <RadioGroup.Label as="span">
                              {option.name}
                            </RadioGroup.Label>
                          </RadioGroup.Option>
                        ))}
                      </div>
                    </RadioGroup>

                    {tools.name === 'Config' ? (
                      <>
                        <RadioGroup
                          value={environment}
                          onChange={handleSetEnvironment}
                        >
                          <RadioGroup.Label className="font-medium text-gray-700 text-xl">
                            Configuration
                          </RadioGroup.Label>
                          <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-3 sm:gap-x-4 mt-2">
                            {environments.map((option) => (
                              <RadioGroup.Option
                                key={option.title}
                                value={option}
                                className={({ active, checked }) =>
                                  classNames(
                                    active
                                      ? 'ring-2 ring-offset-1 ring-blue-500'
                                      : '',
                                    checked
                                      ? 'bg-gray-50 border-transparent text-gray-900'
                                      : 'bg-blue-500 border-blue-200 text-gray-900 hover:bg-blue-400 shadow-lg',
                                    'p-1 text-center w-full',
                                  )
                                }
                              >
                                <RadioGroup.Label as="span" className="sr-only">
                                  {option.title}
                                </RadioGroup.Label>
                                <div className="">
                                  <Image
                                    src={option.image}
                                    alt={option.title}
                                    layout="responsive"
                                    width={32}
                                    height={32}
                                  />
                                </div>
                              </RadioGroup.Option>
                            ))}
                          </div>
                        </RadioGroup>
                        {environment.title == 'Land' ? (
                          <>
                            <RadioGroup
                              value={landWheels}
                              onChange={handleSetLandWheels}
                            >
                              <RadioGroup.Label className="font-medium text-gray-700 text-xl">
                                Engines and Wheels
                              </RadioGroup.Label>
                              <div className="grid grid-cols-1 gap-3 mt-2">
                                {landWheelOptions.map((option) => (
                                  <RadioGroup.Option
                                    key={option.title}
                                    value={option}
                                    className={({ active, checked }) =>
                                      classNames(
                                        active
                                          ? 'ring-2 ring-offset-1 ring-blue-500'
                                          : '',
                                        checked
                                          ? 'bg-gray-50 text-blue-500 border-transparent'
                                          : 'bg-blue-500 border-blue-200 text-white hover:bg-blue-500 shadow-lg',
                                        'p-2 text-center w-full  font-bold',
                                      )
                                    }
                                  >
                                    <RadioGroup.Label as="span">
                                      {option.title}
                                    </RadioGroup.Label>
                                  </RadioGroup.Option>
                                ))}
                              </div>
                            </RadioGroup>
                          </>
                        ) : (
                          <></>
                        )}
                        {environment.title == 'Air' ? (
                          <>
                            <RadioGroup
                              value={airEngines}
                              onChange={handleSetAirEngines}
                            >
                              <RadioGroup.Label className="font-medium text-gray-700 text-xl">
                                Engines and Wheels
                              </RadioGroup.Label>
                              <div className="grid grid-cols-1 gap-3 mt-2">
                                {airEngineOptions.map((option) => (
                                  <RadioGroup.Option
                                    key={option.title}
                                    value={option}
                                    className={({ active, checked }) =>
                                      classNames(
                                        active
                                          ? 'ring-2 ring-offset-1 ring-blue-500'
                                          : '',
                                        checked
                                          ? 'bg-gray-50 text-blue-500 border-transparent'
                                          : 'bg-blue-500 border-blue-200 text-white hover:bg-blue-500 shadow-lg',
                                        'p-2 text-center w-full  font-bold',
                                      )
                                    }
                                  >
                                    <RadioGroup.Label as="span">
                                      {option.title}
                                    </RadioGroup.Label>
                                  </RadioGroup.Option>
                                ))}
                              </div>
                            </RadioGroup>
                          </>
                        ) : (
                          <></>
                        )}
                        {environment.title == 'Sea' ? (
                          <>
                            <RadioGroup
                              value={seaEngines}
                              onChange={handleSetSeaEngines}
                            >
                              <RadioGroup.Label className="font-medium text-gray-700 text-xl">
                                Engines
                              </RadioGroup.Label>
                              <div className="grid grid-cols-1 gap-3 mt-2">
                                {seaEngineOptions.map((option) => (
                                  <RadioGroup.Option
                                    key={option.title}
                                    value={option}
                                    className={({ active, checked }) =>
                                      classNames(
                                        active
                                          ? 'ring-2 ring-offset-1 ring-blue-500'
                                          : '',
                                        checked
                                          ? 'bg-gray-50 text-blue-500 border-transparent'
                                          : 'bg-blue-500 border-blue-200 text-white hover:bg-blue-500 shadow-lg',
                                        'p-2 text-center w-full  font-bold',
                                      )
                                    }
                                  >
                                    <RadioGroup.Label as="span">
                                      {option.title}
                                    </RadioGroup.Label>
                                  </RadioGroup.Option>
                                ))}
                              </div>
                            </RadioGroup>
                          </>
                        ) : (
                          <></>
                        )}
                      </>
                    ) : (
                      <></>
                    )}

                    {tools.name === 'Paint' ? (
                      <>
                        <RadioGroup
                          value={selectedColor}
                          onChange={handleSelectedPaintColor}
                        >
                          <RadioGroup.Label className="font-medium text-gray-700 text-xl">
                            Palette
                          </RadioGroup.Label>
                          <span className="w-full flex flex-wrap p-1 mt-2">
                            {colors.map((color) => (
                              <RadioGroup.Option
                                key={color.name}
                                value={color}
                                className={({ active, checked }) =>
                                  classNames(
                                    color.selectedColor,
                                    active && checked ? 'ring' : '',
                                    !active && checked ? 'ring' : '',
                                    'flex items-center justify-center cursor-pointer shadow-sm m-1',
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
                                    'h-8 w-8 border-black border-opacity-10',
                                  )}
                                />
                              </RadioGroup.Option>
                            ))}
                          </span>
                        </RadioGroup>
                      </>
                    ) : (
                      <></>
                    )}
                  </div>
                  {/* End right column area */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </StrictMode>
    </>
  )
}
