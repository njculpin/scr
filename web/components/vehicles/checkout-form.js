import React, { Suspense, useState, useRef, useEffect } from 'react'
import Script from 'next/script'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import ShowCar from '../../game/show-car'
import useStore from '../../game/store'
import CircleLoader from '../../components/loader'
import Build from './checkout-form'

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Checkout({ auth, minter, router, setOpenCheckout }) {
  const buildRef = useRef()
  const [status, setStatus] = useState({
    code: 0,
    message: '',
  })
  const [vehicleId, setVehicleId] = useState('')
  const name = useStore((state) => state.vehicleName)
  const activeCar = useStore((state) => state.activeCar)

  const canvasRef = useRef()

  return (
    <div className="w-full h-full grid grid-cols-2 gap-2">
      <div className="w-full">
        <div className="flex justify-center items-center">
          <Canvas
            style={{
              width: '512px',
              height: '512px',
            }}
            ref={canvasRef}
            gl={{
              preserveDrawingBuffer: true,
              antialias: true,
            }}
            dpr={[1, 2]}
            camera={{
              position: [10, 5, 8],
              fov: 35,
            }}
          >
            <OrbitControls makeDefault enableZoom={true} enablePan={true} />
            <Suspense fallback={null}>
              <ShowCar />
              <Environment resolution={512}>
                {/* Ceiling */}
                <Lightformer
                  intensity={5}
                  rotation-x={Math.PI / 2}
                  position={[0, 4, -9]}
                  scale={[10, 1, 1]}
                />
                <Lightformer
                  intensity={5}
                  rotation-x={Math.PI / 2}
                  position={[0, 4, -6]}
                  scale={[10, 1, 1]}
                />
                <Lightformer
                  intensity={5}
                  rotation-x={Math.PI / 2}
                  position={[0, 4, -3]}
                  scale={[10, 1, 1]}
                />
                <Lightformer
                  intensity={5}
                  rotation-x={Math.PI / 2}
                  position={[0, 4, 0]}
                  scale={[10, 1, 1]}
                />
                <Lightformer
                  intensity={5}
                  rotation-x={Math.PI / 2}
                  position={[0, 4, 3]}
                  scale={[10, 1, 1]}
                />
                <Lightformer
                  intensity={5}
                  rotation-x={Math.PI / 2}
                  position={[0, 4, 6]}
                  scale={[10, 1, 1]}
                />
                <Lightformer
                  intensity={5}
                  rotation-x={Math.PI / 2}
                  position={[0, 4, 9]}
                  scale={[10, 1, 1]}
                />
                {/* Sides */}
                <Lightformer
                  intensity={5}
                  rotation-y={Math.PI / 2}
                  position={[-50, 2, 0]}
                  scale={[100, 2, 1]}
                />
                <Lightformer
                  intensity={5}
                  rotation-y={-Math.PI / 2}
                  position={[50, 2, 0]}
                  scale={[100, 2, 1]}
                />
              </Environment>
            </Suspense>
            {/* <Build
              ref={buildRef}
              canvasRef={canvasRef}
              setStatus={(e) => setStatus(e)}
              mint={minter}
              router={router}
              setOpenCheckout={setOpenCheckout}
              setVehicleId={(e) => setVehicleId(e)}
              vehicleId={vehicleId}
            /> */}
          </Canvas>
        </div>
        <p className="w-full text-center italic text-xs p-2">
          Move and frame vehicle in frame
        </p>
      </div>
      <div className="w-full">
        <div className="flex flex-col justify-between items-center w-full h-full">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {name ? name : 'Sunset City Factor Vehicle'}
            </h2>
            <p className="text-2xl text-gray-900">5 MATIC</p>
            <div className="mt-6">
              <h4 className="sr-only">Description</h4>
              <p className="text-sm text-gray-700">
                <span>
                  Every vehicle is a unique collectable that automatically gets
                  added to your in game garage upon launch.
                </span>
              </p>
            </div>
            <div className="mt-6">
              <h4 className="sr-only">Specifications</h4>
              <div className="prose prose-sm pb-6">
                <ul role="list">
                  {[
                    {
                      name: 'Top Speed',
                      value: activeCar.speed,
                    },
                    {
                      name: 'Handling',
                      value: activeCar.handling,
                    },
                    {
                      name: 'Acceleration Speed',
                      value: activeCar.acceleration,
                    },
                    {
                      name: 'Mass',
                      value: activeCar.mass,
                    },
                    {
                      name: 'Brake Power',
                      value: activeCar.brake,
                    },
                    {
                      name: 'Power',
                      value: activeCar.power,
                    },
                  ].map((item) => (
                    <li key={item.name}>
                      {item.name} - {item.value}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="w-full">
            {auth.account ? (
              <>
                <div className="mt-2">
                  <button
                    onClick={() => buildRef.current.mint('matic')}
                    className={classNames(
                      status.code === 0
                        ? 'bg-polygonpurple'
                        : 'bg-gray-800 disabled',
                      'flex w-full items-center justify-between border border-transparent py-3 px-8 text-base font-medium text-white',
                    )}
                  >
                    <span className="w-full h-8 flex items-center justify-between">
                      <span className="w-8 h-8">
                        {status.code != 0 && <CircleLoader />}
                      </span>
                      <p className="text-center">
                        {status.code == 0 ? 'Buy With Matic' : status.message}
                      </p>
                    </span>
                  </button>
                </div>
              </>
            ) : (
              <div className="w-full space-y-4">
                <div className="w-full">
                  <button
                    className="bg-black flex w-full items-center justify-between border border-transparent py-3 px-8 text-base font-medium text-white"
                    onClick={() => buildRef.current.mint('credit')}
                  >
                    <span className="w-full h-8 flex items-center justify-between">
                      <span className="w-8 h-8">
                        {status.code != 0 && <CircleLoader />}
                      </span>
                      <p className="text-center">
                        {status.code == 0 ? 'Buy With Credit' : status.message}
                      </p>
                    </span>
                  </button>
                </div>
                <div className="w-full">
                  <button
                    className="bg-gatered flex w-full items-center justify-between border border-transparent py-3 px-8 text-base font-medium text-white"
                    onClick={() => auth.connect()}
                  >
                    <span className="w-full h-8 flex items-center justify-between">
                      <span className="w-8 h-8"></span>
                      <p className="text-center">Connect Wallet</p>
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Script id="close-winter">{`document.getElementById('winter-checkout').addEventListener('close', event => {
		  var iframe = document.getElementById("winter-checkout");
		  iframe.style.visibility = "hidden";
	    })`}</Script>
      <iframe
        id="winter-checkout"
        src=""
        style={{
          position: 'fixed',
          top: '0px',
          bottom: '0px',
          right: '0px',
          width: '100%',
          border: 'none',
          margin: '0',
          padding: '0',
          overflow: 'hidden',
          zIndex: '999999',
          height: '100%',
          visibility: 'hidden',
          display: 'none',
        }}
        allowtransparency="true"
      ></iframe>
    </div>
  )
}
