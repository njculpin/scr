import React, { forwardRef, useState, useRef } from 'react'
import { TransformControls, Select } from '@react-three/drei'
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

  const height = engineConfig.height
  const width = engineConfig.width
  const depth = engineConfig.depth
  const segments = 2

  const car = useStore((state) => state.activeCar)
  const name = car.name
  const editTool = useStore((state) => state.editTool)
  const actions = useStore((state) => state.actions)

  const [selected, setSelected] = useState([])
  const active = selected[0]

  const engineRef = useRef()

  const checkVisibility = (environment) => {
    if (engineConfig.environment === environment) {
      return true
    } else {
      return false
    }
  }

  const updateObjectPosition = () => {
    if (editTool != 'None') {
      if (engineRef) {
        let posX = limitValue(engineRef.current.position.x, -2.5, 2.5)
        let posY = limitValue(engineRef.current.position.y, 0, 2.5)
        let posZ = limitValue(engineRef.current.position.z, -2.5, 2.5)
        switch (active?.name) {
          case '0':
            // "Land Bike"
            actions.setCarEngineAttributes({
              engineId: '0',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '1':
            // "Land Trike"
            actions.setCarEngineAttributes({
              engineId: '1',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '2':
            // "Land Car"
            actions.setCarEngineAttributes({
              engineId: '2',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '3':
            // "Air Single Turbo"
            actions.setCarEngineAttributes({
              engineId: '4',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '4':
            // "Air Twin Turbo"
            actions.setCarEngineAttributes({
              engineId: '4',
              key: 'position',
              value: [posX, posY, posZ],
            })
            actions.setCarEngineAttributes({
              engineId: '5',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            break
          case '5':
            // "Air Twin Turbo"
            actions.setCarEngineAttributes({
              engineId: '4',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            actions.setCarEngineAttributes({
              engineId: '5',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '6':
            // "Air Single Stealth";
            actions.setCarEngineAttributes({
              engineId: '6',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '7':
            // "Air Twin Stealth"
            actions.setCarEngineAttributes({
              engineId: '7',
              key: 'position',
              value: [posX, posY, posZ],
            })
            actions.setCarEngineAttributes({
              engineId: '8',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            break
          case '8':
            // "Air Twin Stealth"
            actions.setCarEngineAttributes({
              engineId: '7',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            actions.setCarEngineAttributes({
              engineId: '8',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '9':
            // "Sea Single Outboard"
            actions.setCarEngineAttributes({
              engineId: '9',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '10':
            // "Sea Dual Outboard"
            actions.setCarEngineAttributes({
              engineId: '10',
              key: 'position',
              value: [posX, posY, posZ],
            })
            actions.setCarEngineAttributes({
              engineId: '11',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            break
          case '11':
            // "Sea Dual Outboard"
            actions.setCarEngineAttributes({
              engineId: '10',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            actions.setCarEngineAttributes({
              engineId: '11',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '12':
            // "Sea Single Inboard"
            actions.setCarEngineAttributes({
              engineId: '12',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '13':
            // "Sea Dual Inboard"
            actions.setCarEngineAttributes({
              engineId: '13',
              key: 'position',
              value: [posX, posY, posZ],
            })
            actions.setCarEngineAttributes({
              engineId: '14',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            break
          case '14':
            // "Sea Dual Inboard"
            actions.setCarEngineAttributes({
              engineId: '13',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            actions.setCarEngineAttributes({
              engineId: '14',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
        }
      }
    }
  }

  const limitValue = (number, minimum, maxiumum) => {
    const min = minimum || -1
    const max = maxiumum || 1
    return Math.min(Math.max(number, min), max)
  }

  const updateObjectScale = () => {
    if (editTool != 'None') {
      if (engineRef) {
        let scaleX = limitValue(engineRef.current.scale.x, 0.25, 1.2)
        let scaleY = limitValue(engineRef.current.scale.y, 0.25, 1.2)
        let scaleZ = limitValue(engineRef.current.scale.z, 0.25, 1.2)
        switch (active?.name) {
          case '4':
            actions.setCarEngineAttributes({
              engineId: '4',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            actions.setCarEngineAttributes({
              engineId: '5',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
          case '5':
            actions.setCarEngineAttributes({
              engineId: '4',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            actions.setCarEngineAttributes({
              engineId: '5',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
          case '7':
            actions.setCarEngineAttributes({
              engineId: '7',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            actions.setCarEngineAttributes({
              engineId: '8',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
          case '8':
            actions.setCarEngineAttributes({
              engineId: '7',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            actions.setCarEngineAttributes({
              engineId: '8',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
          case '10':
            actions.setCarEngineAttributes({
              engineId: '10',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            actions.setCarEngineAttributes({
              engineId: '11',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
          case '11':
            actions.setCarEngineAttributes({
              engineId: '10',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            actions.setCarEngineAttributes({
              engineId: '11',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
          case '13':
            actions.setCarEngineAttributes({
              engineId: '13',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            actions.setCarEngineAttributes({
              engineId: '14',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
          case '14':
            actions.setCarEngineAttributes({
              engineId: '13',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            actions.setCarEngineAttributes({
              engineId: '14',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
          default:
            actions.setCarEngineAttributes({
              engineId: active?.name,
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
        }
      }
    }
  }

  return (
    <group ref={ref}>
      {active && editTool === 'Translate' ? (
        <TransformControls
          object={active}
          mode={'translate'}
          onObjectChange={() => updateObjectPosition()}
        />
      ) : (
        <></>
      )}
      {active && editTool === 'Scale' ? (
        <TransformControls
          object={active}
          mode={'scale'}
          onObjectChange={() => updateObjectScale()}
        />
      ) : (
        <></>
      )}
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
      <Select box onChange={setSelected}>
        <group>
          <mesh
            ref={engineRef}
            scale={engineConfig.scale}
            position={engineConfig.position}
            rotation={engineConfig.rotation}
            receiveShadow
            name={engineConfig.id}
          >
            <boxGeometry
              args={[width, height, depth, segments, segments, segments]}
            />
            <meshStandardMaterial color="white" opacity={0} transparent />
          </mesh>
        </group>
      </Select>
    </group>
  )
})

Engine.displayName = 'Engine'
export default Engine
