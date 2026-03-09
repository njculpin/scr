'use client'

import { useMemo } from 'react'
import { useConvexPolyhedron } from '@react-three/cannon'
import * as THREE from 'three'
import type { ThreeEvent } from '@react-three/fiber'
import type { LevelBlock } from '@/types/map'

interface BlockProps extends LevelBlock {
  onClick?: (e: ThreeEvent<MouseEvent>) => void
}

export default function Block({
  frontLeft,
  frontRight,
  backLeft,
  backRight,
  position,
  rotation,
  color,
  name,
  onClick,
}: BlockProps) {
  const gridSize = 5

  const geo = useMemo(() => {
    const one   = [-gridSize, -gridSize,  gridSize]
    const two   = [ gridSize, -gridSize,  gridSize]
    const three = [-gridSize, frontLeft,  gridSize]
    const four  = [ gridSize, frontRight, gridSize]
    const five  = [ gridSize, -gridSize, -gridSize]
    const seven = [-gridSize, -gridSize, -gridSize]
    const six   = [ gridSize, backRight, -gridSize]
    const eight = [-gridSize, backLeft,  -gridSize]

    const vertices = [
      // front
      { pos: one,   norm: [0, 0, 1],  uv: [0, 1] },
      { pos: two,   norm: [0, 0, 1],  uv: [1, 1] },
      { pos: three, norm: [0, 0, 1],  uv: [0, 0] },
      { pos: four,  norm: [0, 0, 1],  uv: [1, 0] },
      // right
      { pos: two,   norm: [1, 0, 0],  uv: [0, 1] },
      { pos: five,  norm: [1, 0, 0],  uv: [1, 1] },
      { pos: four,  norm: [1, 0, 0],  uv: [0, 0] },
      { pos: six,   norm: [1, 0, 0],  uv: [1, 0] },
      // back
      { pos: five,  norm: [0, 0, -1], uv: [0, 1] },
      { pos: seven, norm: [0, 0, -1], uv: [1, 1] },
      { pos: six,   norm: [0, 0, -1], uv: [0, 0] },
      { pos: eight, norm: [0, 0, -1], uv: [1, 0] },
      // left
      { pos: seven, norm: [-1, 0, 0], uv: [0, 1] },
      { pos: one,   norm: [-1, 0, 0], uv: [1, 1] },
      { pos: eight, norm: [-1, 0, 0], uv: [0, 0] },
      { pos: three, norm: [-1, 0, 0], uv: [1, 0] },
      // top
      { pos: six,   norm: [0, 1, 0],  uv: [0, 1] },
      { pos: eight, norm: [0, 1, 0],  uv: [1, 1] },
      { pos: four,  norm: [0, 1, 0],  uv: [0, 0] },
      { pos: three, norm: [0, 1, 0],  uv: [1, 0] },
      // bottom
      { pos: two,   norm: [0, -1, 0], uv: [0, 1] },
      { pos: one,   norm: [0, -1, 0], uv: [1, 1] },
      { pos: five,  norm: [0, -1, 0], uv: [0, 0] },
      { pos: seven, norm: [0, -1, 0], uv: [1, 0] },
    ]

    const n = vertices.length
    const positions = new Float32Array(n * 3)
    const normals   = new Float32Array(n * 3)
    const uvs       = new Float32Array(n * 2)
    let pi = 0, ni = 0, ui = 0
    for (const v of vertices) {
      positions.set(v.pos, pi); pi += 3
      normals.set(v.norm, ni);  ni += 3
      uvs.set(v.uv, ui);        ui += 2
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('normal',   new THREE.BufferAttribute(normals, 3))
    geometry.setAttribute('uv',       new THREE.BufferAttribute(uvs, 2))
    geometry.setIndex([
       0,  1,  2,  2,  1,  3, // front
       4,  5,  6,  6,  5,  7, // right
       8,  9, 10, 10,  9, 11, // back
      12, 15, 14, 12, 13, 15, // left
      16, 17, 18, 18, 17, 19, // top
      20, 21, 22, 22, 21, 23, // bottom
    ])
    return geometry
  }, [frontLeft, frontRight, backLeft, backRight])

  const verts = useMemo<[number, number, number][]>(() => [
    [-gridSize / 2, -gridSize / 2,   gridSize / 2],
    [ gridSize / 2, -gridSize / 2,   gridSize / 2],
    [-gridSize / 2,  frontLeft / 2,  gridSize / 2],
    [ gridSize / 2,  frontRight / 2, gridSize / 2],
    [ gridSize / 2, -gridSize / 2,  -gridSize / 2],
    [-gridSize / 2, -gridSize / 2,  -gridSize / 2],
    [ gridSize / 2,  backRight / 2, -gridSize / 2],
    [-gridSize / 2,  backLeft / 2,  -gridSize / 2],
  ], [frontLeft, frontRight, backLeft, backRight])

  const faces = useMemo<[number, number, number][]>(() => [
    [0, 1, 2], [2, 1, 3], // front
    [1, 4, 3], [3, 4, 6], // right
    [4, 5, 6], [6, 5, 7], // back
    [5, 0, 7], [7, 0, 2], // left
    [6, 7, 3], [3, 7, 2], // top
    [1, 0, 4], [4, 0, 5], // bottom
  ], [])

  const [blockRef] = useConvexPolyhedron(() => ({
    type: 'Static',
    mass: 100,
    position,
    args: [verts, faces, []],
  }))

  return (
    <mesh
      receiveShadow
      ref={blockRef as unknown as React.RefObject<THREE.Mesh>}
      name={name}
      position={position}
      rotation={rotation}
      geometry={geo}
      scale={0.5}
      onClick={onClick}
    >
      <meshStandardMaterial attach="material" color={color} />
    </mesh>
  )
}
