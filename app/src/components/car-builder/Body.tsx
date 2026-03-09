'use client'

import { useState, useRef, useEffect, forwardRef } from 'react'
import * as THREE from 'three'
import { DoubleSide } from 'three'
import { TransformControls, Select } from '@react-three/drei'
import useCarStore from '@/store/carStore'
import type { Body as BodyType, FaceId } from '@/types/car'
import type { EditTool } from '@/types/common'

interface TriangleProps {
  name: FaceId
  body: string
  one: [number, number, number]
  two: [number, number, number]
  three: [number, number, number]
  color: string
  editTool: EditTool
}

function shadeColor(color: string, percent: number): string {
  let R = parseInt(color.substring(1, 3), 16)
  let G = parseInt(color.substring(3, 5), 16)
  let B = parseInt(color.substring(5, 7), 16)
  R = Math.min(255, Math.floor((R * (100 + percent)) / 100))
  G = Math.min(255, Math.floor((G * (100 + percent)) / 100))
  B = Math.min(255, Math.floor((B * (100 + percent)) / 100))
  const RR = R.toString(16).padStart(2, '0')
  const GG = G.toString(16).padStart(2, '0')
  const BB = B.toString(16).padStart(2, '0')
  return '#' + RR + GG + BB
}

function Triangle({ name, body, one, two, three, color, editTool }: TriangleProps) {
  const setTrianglePaintColor = useCarStore((s) => s.setTrianglePaintColor)
  const selectedPaintColor = useCarStore((s) => s.selectedPaintColor)
  const [hovered, setHover] = useState(false)

  const vertices = new Float32Array([...one, ...two, ...three])
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3))
  geometry.computeVertexNormals()

  return (
    <mesh
      onClick={(e) => {
        e.stopPropagation()
        if (editTool === 'Paint') setTrianglePaintColor(body, name, selectedPaintColor)
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        if (editTool === 'Paint') setHover(true)
      }}
      onPointerOut={(e) => {
        e.stopPropagation()
        if (editTool === 'Paint') setHover(false)
      }}
      geometry={geometry}
    >
      <meshStandardMaterial
        color={hovered ? shadeColor(color, -40) : color}
        roughness={1}
        envMapIntensity={2}
        side={DoubleSide}
        metalness={1}
      />
    </mesh>
  )
}

interface BodyProps {
  name: string
  config: BodyType
}

const Body = forwardRef<THREE.Group, BodyProps>(({ name, config: body }, ref) => {
  const editTool = useCarStore((s) => s.editTool)
  const setCarBodyShape = useCarStore((s) => s.setCarBodyShape)

  const one = body.one
  const two = body.two
  const three = body.three
  const four = body.four
  const five = body.five
  const six = body.six
  const seven = body.seven
  const eight = body.eight

  const [showVertControls, setShowVertControls] = useState(true)
  const [selected, setSelected] = useState<THREE.Object3D[]>([])
  const active = selected[0] as THREE.Mesh | undefined

  useEffect(() => {
    setShowVertControls(editTool === 'Translate')
  }, [editTool])

  const oneRef = useRef<THREE.Mesh>(null)
  const twoRef = useRef<THREE.Mesh>(null)
  const threeRef = useRef<THREE.Mesh>(null)
  const fourRef = useRef<THREE.Mesh>(null)
  const fiveRef = useRef<THREE.Mesh>(null)
  const sixRef = useRef<THREE.Mesh>(null)
  const sevenRef = useRef<THREE.Mesh>(null)
  const eightRef = useRef<THREE.Mesh>(null)

  const limit = (n: number, min = -2.5, max = 2.5) => Math.min(Math.max(n, min), max)

  const updateObject = () => {
    if (editTool === 'None') return
    if (!active) return

    // body-level z offset
    if (active.name === name) {
      const offset = active.position.z
      ;[oneRef, twoRef, threeRef, fourRef, fiveRef, sixRef, sevenRef, eightRef].forEach((r, i) => {
        if (r.current) {
          const base = [one, two, three, four, five, six, seven, eight][i]
          r.current.position.z = base[2] + offset
        }
      })
    }

    const pos = (r: { current: THREE.Mesh | null }) => ({
      x: r.current?.position.x ?? 0,
      y: r.current?.position.y ?? 0,
      z: r.current?.position.z ?? 0,
    })

    switch (active.name) {
      case 'one':
        setCarBodyShape(name, 'one', [limit(pos(oneRef).x), limit(pos(oneRef).y, 0, 2.5), limit(pos(oneRef).z)])
        setCarBodyShape(name, 'two', [limit(pos(oneRef).x * -1), limit(pos(oneRef).y, 0, 2.5), limit(pos(oneRef).z)])
        return
      case 'two':
        setCarBodyShape(name, 'one', [limit(pos(twoRef).x * -1), limit(pos(twoRef).y, 0, 2.5), limit(pos(twoRef).z)])
        setCarBodyShape(name, 'two', [limit(pos(twoRef).x), limit(pos(twoRef).y, 0, 2.5), limit(pos(twoRef).z)])
        return
      case 'three':
        setCarBodyShape(name, 'three', [limit(pos(threeRef).x), limit(pos(threeRef).y, 0, 2.5), limit(pos(threeRef).z)])
        setCarBodyShape(name, 'four', [limit(pos(threeRef).x * -1), limit(pos(threeRef).y, 0, 2.5), limit(pos(threeRef).z)])
        return
      case 'four':
        setCarBodyShape(name, 'three', [limit(pos(fourRef).x * -1), limit(pos(fourRef).y, 0, 2.5), limit(pos(fourRef).z)])
        setCarBodyShape(name, 'four', [limit(pos(fourRef).x), limit(pos(fourRef).y, 0, 2.5), limit(pos(fourRef).z)])
        return
      case 'five':
        setCarBodyShape(name, 'five', [limit(pos(fiveRef).x), limit(pos(fiveRef).y, 0, 2.5), limit(pos(fiveRef).z)])
        setCarBodyShape(name, 'seven', [limit(pos(fiveRef).x * -1), limit(pos(fiveRef).y, 0, 2.5), limit(pos(fiveRef).z)])
        return
      case 'six':
        setCarBodyShape(name, 'six', [limit(pos(sixRef).x), limit(pos(sixRef).y, 0, 2.5), limit(pos(sixRef).z)])
        setCarBodyShape(name, 'eight', [limit(pos(sixRef).x * -1), limit(pos(sixRef).y, 0, 2.5), limit(pos(sixRef).z)])
        return
      case 'seven':
        setCarBodyShape(name, 'five', [limit(pos(sevenRef).x * -1), limit(pos(sevenRef).y, 0, 2.5), limit(pos(sevenRef).z)])
        setCarBodyShape(name, 'seven', [limit(pos(sevenRef).x), limit(pos(sevenRef).y, 0, 2.5), limit(pos(sevenRef).z)])
        return
      case 'eight':
        setCarBodyShape(name, 'six', [limit(pos(eightRef).x * -1), limit(pos(eightRef).y), limit(pos(eightRef).z)])
        setCarBodyShape(name, 'eight', [limit(pos(eightRef).x), limit(pos(eightRef).y, 0, 2.5), limit(pos(eightRef).z)])
        return
    }
  }

  const getPaintedColor = (faceId: FaceId) =>
    body.colors.find((c) => c.id === faceId)?.hex ?? '#78716c'

  return (
    <group ref={ref} position={body.position}>
      {active && editTool === 'Translate' && (
        <TransformControls
          object={active}
          mode="translate"
          visible={showVertControls}
          showX={active.name !== name}
          showY={active.name !== name}
          showZ={true}
          onObjectChange={updateObject}
        />
      )}

      <group>
        <Triangle name="front-bottom" body={body.id} one={one} two={two} three={three} color={getPaintedColor('front-bottom')} editTool={editTool} />
        <Triangle name="front-top" body={body.id} one={four} two={two} three={three} color={getPaintedColor('front-top')} editTool={editTool} />
        <Triangle name="back-bottom" body={body.id} one={five} two={six} three={seven} color={getPaintedColor('back-bottom')} editTool={editTool} />
        <Triangle name="back-top" body={body.id} one={seven} two={six} three={eight} color={getPaintedColor('back-top')} editTool={editTool} />
        <Triangle name="left-bottom" body={body.id} one={one} two={seven} three={eight} color={getPaintedColor('left-bottom')} editTool={editTool} />
        <Triangle name="left-top" body={body.id} one={three} two={one} three={eight} color={getPaintedColor('left-top')} editTool={editTool} />
        <Triangle name="right-top" body={body.id} one={two} two={four} three={six} color={getPaintedColor('right-top')} editTool={editTool} />
        <Triangle name="right-bottom" body={body.id} one={two} two={five} three={six} color={getPaintedColor('right-bottom')} editTool={editTool} />
        <Triangle name="top-back" body={body.id} one={three} two={four} three={eight} color={getPaintedColor('top-back')} editTool={editTool} />
        <Triangle name="top-front" body={body.id} one={eight} two={four} three={six} color={getPaintedColor('top-front')} editTool={editTool} />
        <Triangle name="bottom-front" body={body.id} one={one} two={two} three={five} color={getPaintedColor('bottom-front')} editTool={editTool} />
        <Triangle name="bottom-back" body={body.id} one={one} two={five} three={seven} color={getPaintedColor('bottom-back')} editTool={editTool} />
      </group>

      <Select box onChange={(objs) => setSelected(objs as THREE.Object3D[])}>
        {editTool !== 'None' && (
          <group visible={showVertControls}>
            {([
              ['one', one, oneRef],
              ['two', two, twoRef],
              ['three', three, threeRef],
              ['four', four, fourRef],
              ['five', five, fiveRef],
              ['six', six, sixRef],
              ['seven', seven, sevenRef],
              ['eight', eight, eightRef],
            ] as [string, [number, number, number], React.RefObject<THREE.Mesh | null>][]).map(([vName, pos, vRef]) => (
              <group key={vName}>
                <mesh ref={vRef} name={vName} position={pos}>
                  <sphereGeometry args={[0.1, 8, 8]} />
                  <meshBasicMaterial color="orange" />
                </mesh>
              </group>
            ))}
          </group>
        )}
      </Select>
    </group>
  )
})

Body.displayName = 'Body'
export default Body
