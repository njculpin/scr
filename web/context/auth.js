import { createContext, useContext, useEffect, useState } from 'react'
import { ethers } from 'ethers'
import Web3Modal from 'web3modal'

const authContext = createContext()

const mainNet = {
  rpcUrl: process.env.NEXT_PUBLIC_ALCHEMY_MAIN,
  chainId: 137,
}

const testNet = {
  rpcUrl: process.env.NEXT_PUBLIC_ALCHEMY_TEST,
  chainId: 80001,
}

export function AuthProvider({ children }) {
  const auth = useAuthProvider()
  return <authContext.Provider value={auth}>{children}</authContext.Provider>
}

export const useAuth = () => {
  return useContext(authContext)
}

function useAuthProvider() {
  const [useTestNet, setUseTestNet] = useState(false)
  const [account, setAccount] = useState(null)

  useEffect(() => {
    const listenForChange = async () => {
      if (window.ethereum) {
        window.ethereum.on('accountsChanged', (accounts) => {
          setAccount(accounts[0])
        })

        window.ethereum.on('chainChanged', () => {
          pageReload()
        })

        window.ethereum.on('disconnect', () => {
          pageReload()
        })
        return () => window.ethereum.removeListener('chainChanged', pageReload)
      }
    }
    listenForChange()
  }, [])

  const pageReload = () => {
    window.location.reload()
  }

  const connect = async () => {
    try {
      const web3Modal = new Web3Modal({
        network: useTestNet ? testNet : mainNet,
        cacheProvider: true,
      })
      const connection = await web3Modal.connect()
      const provider = new ethers.providers.Web3Provider(connection)
      const signer = provider.getSigner()
      const address = await signer.getAddress()
      setAccount(address)
    } catch (err) {
      // connection failed
    }
  }

  return {
    account,
    connect,
  }
}
