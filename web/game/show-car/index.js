import React, { useEffect, useState } from 'react'

import useStore from '../../game/store'
import Wheel from './wheel'
import Engine from './engine'
import Body from './body'

export default function Car({ rotation, position }) {
  const car = useStore((state) => state.activeCar)
  const [wheels, setWheels] = useState([])
  const [engines, setEngines] = useState([])

  useEffect(() => {
    let wheelData = car['wheels']
      .filter((x) => x.environment === car.environment)
      .filter((x) => x.name === car.name.split(' ')[0])
    setWheels(wheelData)
  }, [car])

  useEffect(() => {
    let engineData = car['engines']
      .filter((x) => x.environment === car.environment)
      .filter((x) => x.name === car.name)
    setEngines(engineData)
  }, [car])

  return (
    <group rotation={rotation} position={position}>
      <group>
        {car['bodies'].map(function (body, index) {
          return <Body key={index} name={`${index}`} config={body} />
        })}
      </group>
      <group>
        {wheels.map(function (wheel, index) {
          return <Wheel key={index} name={`${wheel.id}`} config={wheel} />
        })}
      </group>
      <group>
        {engines.map(function (engine, index) {
          return <Engine key={index} name={`${engine.id}`} config={engine} />
        })}
      </group>
    </group>
  )
}
