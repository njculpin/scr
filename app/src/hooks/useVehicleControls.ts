'use client'

import { useRef, useEffect } from 'react'

interface Controls {
  forward: boolean
  backward: boolean
  left: boolean
  right: boolean
  brake: boolean
}

export function useVehicleControls(): React.MutableRefObject<Controls> {
  const keys = useRef<Controls>({
    forward: false,
    backward: false,
    left: false,
    right: false,
    brake: false,
  })

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'w' || e.key === 'ArrowUp')    { keys.current.forward  = true; e.preventDefault() }
      if (e.key === 's' || e.key === 'ArrowDown')  { keys.current.backward = true; e.preventDefault() }
      if (e.key === 'a' || e.key === 'ArrowLeft')  { keys.current.left     = true; e.preventDefault() }
      if (e.key === 'd' || e.key === 'ArrowRight') { keys.current.right    = true; e.preventDefault() }
      if (e.key === ' ')                            { keys.current.brake    = true; e.preventDefault() }
    }
    const up = (e: KeyboardEvent) => {
      if (e.key === 'w' || e.key === 'ArrowUp')    keys.current.forward  = false
      if (e.key === 's' || e.key === 'ArrowDown')  keys.current.backward = false
      if (e.key === 'a' || e.key === 'ArrowLeft')  keys.current.left     = false
      if (e.key === 'd' || e.key === 'ArrowRight') keys.current.right    = false
      if (e.key === ' ')                            keys.current.brake    = false
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [])

  return keys
}
