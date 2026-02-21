import { createContext, useContext } from 'react'

const helloContext = createContext()

export function HelloProvider({ children }) {
  const name = HelloProvider()
  return <helloContext.Provider value={name}>{children}</helloContext.Provider>
}

export const useHello = () => {
  return useContext(helloContext)
}

function useHelloProvider() {}
