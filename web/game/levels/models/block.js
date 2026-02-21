import React, { useMemo } from 'react'
import { useConvexPolyhedron } from '@react-three/cannon'
import * as THREE from 'three'
import { Geometry } from 'three-stdlib'

export default function Block(props) {
  const frontLeft = props.frontLeft
  const frontRight = props.frontRight
  const backLeft = props.backLeft
  const backRight = props.backRight
  const gridSize = 5
  const geo = useMemo(() => {
    const one = [-gridSize, -gridSize, gridSize] // front left bottom
    const two = [gridSize, -gridSize, gridSize] // front right bottom
    const three = [-gridSize, frontLeft, gridSize] // front left top
    const four = [gridSize, frontRight, gridSize] // front right top
    const five = [gridSize, -gridSize, -gridSize] // back right bottom
    const seven = [-gridSize, -gridSize, -gridSize] // back left bottom
    const six = [gridSize, backRight, -gridSize] // back right top
    const eight = [-gridSize, backLeft, -gridSize] // back left top
    const vertices = [
      // front
      { pos: one, norm: [0, 0, 1], uv: [0, 1] }, // 0
      { pos: two, norm: [0, 0, 1], uv: [1, 1] }, // 1
      { pos: three, norm: [0, 0, 1], uv: [0, 0] }, // 2
      { pos: four, norm: [0, 0, 1], uv: [1, 0] }, // 3
      // right
      { pos: two, norm: [1, 0, 0], uv: [0, 1] }, // 4
      { pos: five, norm: [1, 0, 0], uv: [1, 1] }, // 5
      { pos: four, norm: [1, 0, 0], uv: [0, 0] }, // 6
      { pos: six, norm: [1, 0, 0], uv: [1, 0] }, // 7
      // back
      { pos: five, norm: [0, 0, -1], uv: [0, 1] }, // 8
      { pos: seven, norm: [0, 0, -1], uv: [1, 1] }, // 9
      { pos: six, norm: [0, 0, -1], uv: [0, 0] }, // 10
      { pos: eight, norm: [0, 0, -1], uv: [1, 0] }, // 11
      // left
      { pos: seven, norm: [-1, 0, 0], uv: [0, 1] }, // 12
      { pos: one, norm: [-1, 0, 0], uv: [1, 1] }, // 13
      { pos: eight, norm: [-1, 0, 0], uv: [0, 0] }, // 14
      { pos: three, norm: [-1, 0, 0], uv: [1, 0] }, // 15
      // top
      { pos: six, norm: [0, 1, 0], uv: [0, 1] }, // 8
      { pos: eight, norm: [0, 1, 0], uv: [1, 1] }, // 17
      { pos: four, norm: [0, 1, 0], uv: [0, 0] }, // 18
      { pos: three, norm: [0, 1, 0], uv: [1, 0] }, // 19
      // bottom
      { pos: two, norm: [0, -1, 0], uv: [0, 1] }, // 20
      { pos: one, norm: [0, -1, 0], uv: [1, 1] }, // 21
      { pos: five, norm: [0, -1, 0], uv: [0, 0] }, // 22
      { pos: seven, norm: [0, -1, 0], uv: [1, 0] }, // 23
    ]
    const numVertices = vertices.length
    const positionNumComponents = 3
    const normalNumComponents = 3
    const uvNumComponents = 2
    const positions = new Float32Array(numVertices * positionNumComponents)
    const normals = new Float32Array(numVertices * normalNumComponents)
    const uvs = new Float32Array(numVertices * uvNumComponents)
    let posNdx = 0
    let nrmNdx = 0
    let uvNdx = 0
    for (const vertex of vertices) {
      positions.set(vertex.pos, posNdx)
      normals.set(vertex.norm, nrmNdx)
      uvs.set(vertex.uv, uvNdx)
      posNdx += positionNumComponents
      nrmNdx += normalNumComponents
      uvNdx += uvNumComponents
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, positionNumComponents),
    )
    geometry.setAttribute(
      'normal',
      new THREE.BufferAttribute(normals, normalNumComponents),
    )
    geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, uvNumComponents))
    geometry.setIndex([
      0,
      1,
      2,
      2,
      1,
      3, // front
      4,
      5,
      6,
      6,
      5,
      7, // right
      8,
      9,
      10,
      10,
      9,
      11, // back
      12,
      15,
      14,
      12,
      13,
      15, // left
      16,
      17,
      18,
      18,
      17,
      19, // top
      20,
      21,
      22,
      22,
      21,
      23, // bottom
    ])
    return geometry
  }, [])

  function toConvexProps(bufferGeometry) {
    const geo = new Geometry().fromBufferGeometry(bufferGeometry)
    geo.mergeVertices()
    return [
      geo.vertices.map((v) => [v.x / 2, v.y / 2, v.z / 2]),
      geo.faces.map((f) => [f.a, f.b, f.c]),
      [],
    ]
  }
  const geometry = useMemo(() => toConvexProps(geo), [geo])
  const [blockRef] = useConvexPolyhedron(() => ({
    type: 'Static',
    mass: 100,
    position: props.position,
    args: geometry,
  }))
  return (
    <mesh receiveShadow ref={blockRef} {...props} geometry={geo} scale={0.5}>
      <meshStandardMaterial attach="material" color={props.color} />
    </mesh>
  )
}
