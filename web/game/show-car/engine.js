import React, { forwardRef } from 'react'
import useStore from '../../game/store'
import CarEngine from './placeholders/LandEngine'
import MotoEngine from './placeholders/MotoEngine'
import TrikeEngine from './placeholders/TrikeEngine'
import SeaEngine from './placeholders/SeaEngine'
import SeaEngineIn from './placeholders/SeaEngineEnclosed'
import AirEngine from './placeholders/AirEngine'
import AirEngineIn from './placeholders/AirEngineEnclosed'

const Engine = forwardRef(({ ...props }, ref) => {
  const engineConfig = props.config
  const car = useStore((state) => state.activeCar)
  const name = car.name

  const checkVisibility = (environment) => {
    if (engineConfig.environment === environment) {
      return true
    } else {
      return false
    }
  }

  return (
    <group ref={ref}>
      <group
        visible={checkVisibility('Land')}
        scale={engineConfig.scale}
        position={engineConfig.position}
        rotation={engineConfig.rotation}
      >
        <CarEngine visible={name === 'Car'} name={props.name} />
        <MotoEngine visible={name === 'Bike'} name={props.name} />
        <TrikeEngine visible={name === 'Trike'} name={props.name} />
      </group>
      <group
        visible={checkVisibility('Air')}
        scale={engineConfig.scale}
        position={engineConfig.position}
        rotation={engineConfig.rotation}
      >
        <AirEngine
          visible={name.split(' ')[1] === 'Turbo' ? true : false}
          name={props.name}
        />
        <AirEngineIn
          visible={name.split(' ')[1] === 'Stealth' ? true : false}
          name={props.name}
        />
      </group>
      <group
        visible={checkVisibility('Sea')}
        scale={engineConfig.scale}
        position={engineConfig.position}
        rotation={engineConfig.rotation}
      >
        <SeaEngine
          visible={name.split(' ')[1] === 'Outboard' ? true : false}
          name={props.name}
        />
        <SeaEngineIn
          visible={name.split(' ')[1] === 'Inboard' ? true : false}
          name={props.name}
        />
      </group>
    </group>
  )
})

Engine.displayName = 'Engine'
export default Engine
