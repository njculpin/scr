import React, { useState, useRef, useEffect, forwardRef } from 'react'
import * as THREE from 'three'
import { TransformControls, Select } from '@react-three/drei'
import useStore from '../../game/store'
import { DoubleSide } from 'three'

const Body = forwardRef(({ ...props }, ref) => {
  const body = props.config
  const actions = useStore((state) => state.actions)
  const editTool = useStore((state) => state.editTool)
  const selectedPaintColor = useStore((state) => state.selectedPaintColor)
  const one = [body.one[0], body.one[1], body.one[2]] // front left bottom
  const two = [body.two[0], body.two[1], body.two[2]] // front right bottom
  const three = [body.three[0], body.three[1], body.three[2]] // front left top
  const four = [body.four[0], body.four[1], body.four[2]] // front right top
  const five = [body.five[0], body.five[1], body.five[2]] // back right bottom
  const seven = [body.seven[0], body.seven[1], body.seven[2]] // back left bottom
  const six = [body.six[0], body.six[1], body.six[2]] // back right top
  const eight = [body.eight[0], body.eight[1], body.eight[2]] // back left top

  function Triangle(props) {
    var vertices = new Float32Array([
      ...props.one,
      ...props.two,
      ...props.three,
    ])
    var color = props.color
    var geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3))
    geometry.computeVertexNormals()
    const [hovered, setHover] = useState(false)
    const handleHoverOver = (hover) => {
      if (props.editTool === 'Paint') {
        setHover(hover)
      }
    }
    const handleHoverOut = (hover) => {
      if (props.editTool === 'Paint') {
        setHover(hover)
      }
    }
    const handleClick = (body, name, color) => {
      if (props.editTool === 'Paint') {
        actions.setTrianglePaintColor(body, name, color)
      }
    }
    return (
      <mesh
        onClick={(e) => {
          e.stopPropagation() // prevents cick through
          handleClick(props.body, props.name, selectedPaintColor)
        }}
        onPointerOver={(e) => {
          e.stopPropagation() // prevents cick through
          handleHoverOver(true)
        }}
        onPointerOut={(e) => {
          e.stopPropagation() // prevents cick through
          handleHoverOut(false)
        }}
        geometry={geometry}
      >
        <meshStandardMaterial
          color={hovered ? shadeColor(color, -40) : color}
          roughness={1}
          envMapIntensity={2}
          side={DoubleSide}
          metalness={1}
          receiveShadow
          castShadow
        />
      </mesh>
    )
  }

  function shadeColor(color, percent) {
    var R = parseInt(color.substring(1, 3), 16)
    var G = parseInt(color.substring(3, 5), 16)
    var B = parseInt(color.substring(5, 7), 16)
    R = parseInt((R * (100 + percent)) / 100)
    G = parseInt((G * (100 + percent)) / 100)
    B = parseInt((B * (100 + percent)) / 100)
    R = R < 255 ? R : 255
    G = G < 255 ? G : 255
    B = B < 255 ? B : 255
    var RR = R.toString(16).length == 1 ? '0' + R.toString(16) : R.toString(16)
    var GG = G.toString(16).length == 1 ? '0' + G.toString(16) : G.toString(16)
    var BB = B.toString(16).length == 1 ? '0' + B.toString(16) : B.toString(16)
    return '#' + RR + GG + BB
  }

  const getPaintedColor = (triange) => {
    return body.colors.find((x) => x.id === triange).hex
  }

  const [showVertControls, setShowVertControls] = useState(true)
  const [selected, setSelected] = useState([])
  const active = selected[0]

  useEffect(() => {
    if (editTool == 'Translate') {
      setShowVertControls(true)
    } else {
      setShowVertControls(false)
    }
  }, [editTool])

  const transform = useRef()
  const oneRef = useRef()
  const twoRef = useRef()
  const threeRef = useRef()
  const fourRef = useRef()
  const fiveRef = useRef()
  const sixRef = useRef()
  const sevenRef = useRef()
  const eightRef = useRef()

  const limitValue = (number, minimum, maxiumum) => {
    const min = minimum || -2.5
    const max = maxiumum || 2.5
    return Math.min(Math.max(number, min), max)
  }

  const updateObject = () => {
    if (editTool != 'None') {
      if (
        oneRef &&
        twoRef &&
        threeRef &&
        fourRef &&
        fiveRef &&
        sixRef &&
        sevenRef &&
        eightRef
      ) {
        if (active?.name === props.name) {
          let offset = active.position.z
          oneRef.current.position.z = one[2] + offset
          twoRef.current.position.z = two[2] + offset
          threeRef.current.position.z = three[2] + offset
          fourRef.current.position.z = four[2] + offset
          fiveRef.current.position.z = five[2] + offset
          sixRef.current.position.z = six[2] + offset
          sevenRef.current.position.z = seven[2] + offset
          eightRef.current.position.z = eight[2] + offset
        }
        switch (active?.name) {
          case 'one':
            actions.setCarBodyShape({
              name: props.name,
              key: 'one',
              value: [
                limitValue(oneRef.current.position.x),
                limitValue(oneRef.current.position.y, 0, 2.5),
                limitValue(oneRef.current.position.z),
              ],
            })
            actions.setCarBodyShape({
              name: props.name,
              key: 'two',
              value: [
                limitValue(oneRef.current.position.x * -1),
                limitValue(oneRef.current.position.y, 0, 2.5),
                limitValue(oneRef.current.position.z),
              ],
            })
            return
          case 'two':
            actions.setCarBodyShape({
              name: props.name,
              key: 'one',
              value: [
                limitValue(twoRef.current.position.x * -1),
                limitValue(twoRef.current.position.y, 0, 2.5),
                limitValue(twoRef.current.position.z),
              ],
            })
            actions.setCarBodyShape({
              name: props.name,
              key: 'two',
              value: [
                limitValue(twoRef.current.position.x),
                limitValue(twoRef.current.position.y, 0, 2.5),
                limitValue(twoRef.current.position.z),
              ],
            })
            return
          case 'three':
            actions.setCarBodyShape({
              name: props.name,
              key: 'three',
              value: [
                limitValue(threeRef.current.position.x),
                limitValue(threeRef.current.position.y, 0, 2.5),
                limitValue(threeRef.current.position.z),
              ],
            })
            actions.setCarBodyShape({
              name: props.name,
              key: 'four',
              value: [
                limitValue(threeRef.current.position.x * -1),
                limitValue(threeRef.current.position.y, 0, 2.5),
                limitValue(threeRef.current.position.z),
              ],
            })
            return
          case 'four':
            actions.setCarBodyShape({
              name: props.name,
              key: 'three',
              value: [
                limitValue(fourRef.current.position.x * -1),
                limitValue(fourRef.current.position.y, 0, 2.5),
                limitValue(fourRef.current.position.z),
              ],
            })
            actions.setCarBodyShape({
              name: props.name,
              key: 'four',
              value: [
                limitValue(fourRef.current.position.x),
                limitValue(fourRef.current.position.y, 0, 2.5),
                limitValue(fourRef.current.position.z),
              ],
            })
            return
          case 'five':
            actions.setCarBodyShape({
              name: props.name,
              key: 'five',
              value: [
                limitValue(fiveRef.current.position.x),
                limitValue(fiveRef.current.position.y, 0, 2.5),
                limitValue(fiveRef.current.position.z),
              ],
            })
            actions.setCarBodyShape({
              name: props.name,
              key: 'seven',
              value: [
                limitValue(fiveRef.current.position.x * -1),
                limitValue(fiveRef.current.position.y, 0, 2.5),
                limitValue(fiveRef.current.position.z),
              ],
            })
            return
          case 'six':
            actions.setCarBodyShape({
              name: props.name,
              key: 'six',
              value: [
                limitValue(sixRef.current.position.x),
                limitValue(sixRef.current.position.y, 0, 2.5),
                limitValue(sixRef.current.position.z),
              ],
            })
            actions.setCarBodyShape({
              name: props.name,
              key: 'eight',
              value: [
                limitValue(sixRef.current.position.x * -1),
                limitValue(sixRef.current.position.y, 0, 2.5),
                limitValue(sixRef.current.position.z),
              ],
            })
            return
          case 'seven':
            actions.setCarBodyShape({
              name: props.name,
              key: 'five',
              value: [
                limitValue(sevenRef.current.position.x * -1),
                limitValue(sevenRef.current.position.y, 0, 2.5),
                limitValue(sevenRef.current.position.z),
              ],
            })
            actions.setCarBodyShape({
              name: props.name,
              key: 'seven',
              value: [
                limitValue(sevenRef.current.position.x),
                limitValue(sevenRef.current.position.y, 0, 2.5),
                limitValue(sevenRef.current.position.z),
              ],
            })
            return
          case 'eight':
            actions.setCarBodyShape({
              name: props.name,
              key: 'six',
              value: [
                limitValue(eightRef.current.position.x * -1),
                limitValue(eightRef.current.position.y),
                limitValue(eightRef.current.position.z),
              ],
            })
            actions.setCarBodyShape({
              type: 'bodies',
              name: props.name,
              key: 'eight',
              value: [
                limitValue(eightRef.current.position.x),
                limitValue(eightRef.current.position.y, 0, 2.5),
                limitValue(eightRef.current.position.z),
              ],
            })
            return
        }
      }
    }
  }

  return (
    <group ref={ref} position={body.position}>
      {active && editTool === 'Translate' ? (
        <TransformControls
          ref={transform}
          object={active}
          mode={'translate'}
          receiveShadow={false}
          visible={showVertControls}
          showX={active?.name === props.name ? false : true}
          showY={active?.name === props.name ? false : true}
          showZ={active?.name === props.name ? true : true}
          onObjectChange={() => updateObject()}
        />
      ) : (
        <></>
      )}
      <group>
        <Triangle
          name={'front-bottom'}
          body={body.id}
          one={one}
          two={two}
          three={three}
          color={getPaintedColor('front-bottom')}
          editTool={editTool}
        />
        <Triangle
          name={'front-top'}
          body={body.id}
          one={four}
          two={two}
          three={three}
          color={getPaintedColor('front-top')}
          editTool={editTool}
        />
        <Triangle
          name={'back-bottom'}
          body={body.id}
          one={five}
          two={six}
          three={seven}
          color={getPaintedColor('back-bottom')}
          editTool={editTool}
        />
        <Triangle
          name={'back-top'}
          body={body.id}
          one={seven}
          two={six}
          three={eight}
          color={getPaintedColor('back-top')}
          editTool={editTool}
        />
        <Triangle
          name={'left-bottom'}
          body={body.id}
          one={one}
          two={seven}
          three={eight}
          color={getPaintedColor('left-bottom')}
          editTool={editTool}
        />
        <Triangle
          name={'left-top'}
          body={body.id}
          one={three}
          two={one}
          three={eight}
          color={getPaintedColor('left-top')}
          editTool={editTool}
        />
        <Triangle
          name={'right-top'}
          body={body.id}
          one={two}
          two={four}
          three={six}
          color={getPaintedColor('right-top')}
          editTool={editTool}
        />
        <Triangle
          name={'right-bottom'}
          body={body.id}
          one={two}
          two={five}
          three={six}
          color={getPaintedColor('right-bottom')}
          editTool={editTool}
        />
        <Triangle
          name={'top-back'}
          body={body.id}
          one={three}
          two={four}
          three={eight}
          color={getPaintedColor('top-back')}
          editTool={editTool}
        />
        <Triangle
          name={'top-front'}
          body={body.id}
          one={eight}
          two={four}
          three={six}
          color={getPaintedColor('top-front')}
          editTool={editTool}
        />
        <Triangle
          name={'bottom-front'}
          body={body.id}
          one={one}
          two={two}
          three={five}
          color={getPaintedColor('bottom-front')}
          editTool={editTool}
        />
        <Triangle
          name={'bottom-back'}
          body={body.id}
          one={one}
          two={five}
          three={seven}
          color={getPaintedColor('bottom-back')}
          editTool={editTool}
        />
      </group>
      <Select box onChange={setSelected}>
        {editTool != 'None' && (
          <group visible={showVertControls}>
            <group>
              <mesh
                receiveShadow={false}
                ref={oneRef}
                name={'one'}
                position={one}
              >
                <sphereBufferGeometry attach="geometry" args={[0.1, 8, 8]} />
                <meshBasicMaterial attach="material" color={'orange'} />
              </mesh>
            </group>
            <group>
              <mesh
                receiveShadow={false}
                ref={twoRef}
                name={'two'}
                position={two}
              >
                <sphereBufferGeometry attach="geometry" args={[0.1, 8, 8]} />
                <meshBasicMaterial attach="material" color={'orange'} />
              </mesh>
            </group>
            <group>
              <mesh
                receiveShadow={false}
                ref={threeRef}
                name={'three'}
                position={three}
              >
                <sphereBufferGeometry attach="geometry" args={[0.1, 8, 8]} />
                <meshBasicMaterial attach="material" color={'orange'} />
              </mesh>
            </group>
            <group>
              <mesh
                receiveShadow={false}
                ref={fourRef}
                name={'four'}
                position={four}
              >
                <sphereBufferGeometry attach="geometry" args={[0.1, 8, 8]} />
                <meshBasicMaterial attach="material" color={'orange'} />
              </mesh>
            </group>
            <group>
              <mesh
                receiveShadow={false}
                ref={fiveRef}
                name={'five'}
                position={five}
              >
                <sphereBufferGeometry attach="geometry" args={[0.1, 8, 8]} />
                <meshBasicMaterial attach="material" color={'orange'} />
              </mesh>
            </group>
            <group>
              <mesh
                receiveShadow={false}
                ref={sixRef}
                name={'six'}
                position={six}
              >
                <sphereBufferGeometry attach="geometry" args={[0.1, 8, 8]} />
                <meshBasicMaterial attach="material" color={'orange'} />
              </mesh>
            </group>
            <group>
              <mesh
                receiveShadow={false}
                ref={sevenRef}
                name={'seven'}
                position={seven}
              >
                <sphereBufferGeometry attach="geometry" args={[0.1, 8, 8]} />
                <meshBasicMaterial attach="material" color={'orange'} />
              </mesh>
            </group>
            <group>
              <mesh
                receiveShadow={false}
                ref={eightRef}
                name={'eight'}
                position={eight}
              >
                <sphereBufferGeometry attach="geometry" args={[0.1, 8, 8]} />
                <meshBasicMaterial attach="material" color={'orange'} />
              </mesh>
            </group>
          </group>
        )}
      </Select>
    </group>
  )
})

Body.displayName = 'Body'
export default Body
