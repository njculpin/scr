import { usePlane } from '@react-three/cannon'

export default function Plane(props) {
  const [ref] = usePlane(() => ({
    rotation: props.rotation,
    position: props.position,
    ...props,
  }))
  if (props.type === 'ground') {
    return (
      <mesh receiveShadow ref={ref}>
        <planeBufferGeometry args={[props.width, props.height]} />
        <shadowMaterial attach="material" color="#000000" />
      </mesh>
    )
  }
  if (props.type === 'wall') {
    return (
      <mesh ref={ref}>
        <planeBufferGeometry args={[props.width, props.height]} />
        <meshBasicMaterial
          attach="material"
          color={props.color}
          visible={props.visible}
          transparent={!props.visible}
        />
      </mesh>
    )
  }
}
