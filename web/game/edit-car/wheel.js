import React, { forwardRef, useState, useRef } from 'react'
import { TransformControls, Select } from '@react-three/drei'
import useStore from '../../game/store'

const Wheel = forwardRef(({ ...props }, ref) => {
  const wheelConfig = props.config

  const radius = wheelConfig.radius
  const width = wheelConfig.width
  const radialSegments = 22

  const editTool = useStore((state) => state.editTool)
  const actions = useStore((state) => state.actions)

  const [selected, setSelected] = useState([])
  const active = selected[0]

  const wheelRef = useRef()

  const updateObjectPosition = () => {
    if (editTool != 'None') {
      if (wheelRef) {
        let posX = limitValue(wheelRef.current.position.x, -2.5, 2.5)
        let posY = limitValue(wheelRef.current.position.y, 0, 2.5)
        let posZ = limitValue(wheelRef.current.position.z, -2.5, 2.5)
        switch (active?.name) {
          case '0':
            actions.setCarWheelPosition({
              wheelId: '0',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '1':
            actions.setCarWheelPosition({
              wheelId: '1',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '2':
            actions.setCarWheelPosition({
              wheelId: '2',
              key: 'position',
              value: [posX, posY, posZ],
            })
            actions.setCarWheelPosition({
              wheelId: '3',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            break
          case '3':
            actions.setCarWheelPosition({
              wheelId: '2',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            actions.setCarWheelPosition({
              wheelId: '3',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '4':
            actions.setCarWheelPosition({
              wheelId: '4',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '5':
            actions.setCarWheelPosition({
              wheelId: '5',
              key: 'position',
              value: [posX, posY, posZ],
            })
            actions.setCarWheelPosition({
              wheelId: '6',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            break
          case '6':
            actions.setCarWheelPosition({
              wheelId: '5',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            actions.setCarWheelPosition({
              wheelId: '6',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '7':
            actions.setCarWheelPosition({
              wheelId: '7',
              key: 'position',
              value: [posX, posY, posZ],
            })
            actions.setCarWheelPosition({
              wheelId: '8',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            break
          case '8':
            actions.setCarWheelPosition({
              wheelId: '7',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            actions.setCarWheelPosition({
              wheelId: '8',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '9':
            actions.setCarWheelPosition({
              wheelId: '9',
              key: 'position',
              value: [posX, posY, posZ],
            })
            actions.setCarWheelPosition({
              wheelId: '10',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            break
          case '10':
            actions.setCarWheelPosition({
              wheelId: '9',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            actions.setCarWheelPosition({
              wheelId: '10',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '11':
            actions.setCarWheelPosition({
              wheelId: '11',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '12':
            actions.setCarWheelPosition({
              wheelId: '12',
              key: 'position',
              value: [posX, posY, posZ],
            })
            actions.setCarWheelPosition({
              wheelId: '13',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            break
          case '13':
            actions.setCarWheelPosition({
              wheelId: '12',
              key: 'position',
              value: [posX * -1, posY, posZ],
            })
            actions.setCarWheelPosition({
              wheelId: '13',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
          case '14':
            actions.setCarWheelPosition({
              wheelId: '14',
              key: 'position',
              value: [posX, posY, posZ],
            })
            break
        }
      }
    }
  }

  const updateObjectScale = () => {
    console.log('active', active?.name)
    if (editTool != 'None') {
      if (wheelRef) {
        let scaleX = limitValue(wheelRef.current.scale.x, 1, 3)
        let scaleY = limitValue(wheelRef.current.scale.y, 1, 3)
        let scaleZ = limitValue(wheelRef.current.scale.z, 1, 3)
        actions.setCarWheelScale({
          wheelId: active?.name,
          key: 'scale',
          value: [scaleX, scaleY, scaleZ],
        })

        switch (active?.name) {
          case '2':
            actions.setCarWheelScale({
              wheelId: '3',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
          case '3':
            actions.setCarWheelScale({
              wheelId: '2',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
          case '5':
            actions.setCarWheelScale({
              wheelId: '6',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
          case '6':
            actions.setCarWheelScale({
              wheelId: '5',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
          case '7':
            actions.setCarWheelScale({
              wheelId: '8',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
          case '8':
            actions.setCarWheelScale({
              wheelId: '7',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
          case '9':
            actions.setCarWheelScale({
              wheelId: '10',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
          case '10':
            actions.setCarWheelScale({
              wheelId: '9',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
          case '12':
            actions.setCarWheelScale({
              wheelId: '13',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
            })
            break
          case '13':
            actions.setCarWheelScale({
              wheelId: '12',
              key: 'scale',
              value: [scaleX, scaleY, scaleZ],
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
        rotation={wheelConfig.rotation}
        position={wheelConfig.position}
        scale={wheelConfig.scale}
      >
        <mesh receiveShadow>
          <cylinderGeometry args={[radius, radius, width, radialSegments]} />
          <meshBasicMaterial color={'#44403c'} />
        </mesh>
      </group>
      <Select box onChange={setSelected}>
        <group>
          <mesh
            ref={wheelRef}
            scale={wheelConfig.scale}
            rotation={wheelConfig.rotation}
            position={wheelConfig.position}
            recieveShadow={false}
            name={wheelConfig.id}
          >
            <cylinderGeometry args={[radius, radius, width, radialSegments]} />
            <meshStandardMaterial color="white" opacity={0} transparent />
          </mesh>
        </group>
      </Select>
    </group>
  )
})
Wheel.displayName = 'Wheel'
export default Wheel
