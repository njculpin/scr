import { createContext, useContext, useState } from 'react'
import { ethers } from 'ethers'
import Web3Modal from 'web3modal'
import VehicleNFTAddress from '../contracts/data/VehicleNFT-address.json'
import VehicleNFT from '../contracts/data/VehicleNFT.json'

import { Alchemy } from 'alchemy-sdk'
const alchemy = new Alchemy()

const mintContext = createContext()

const mainNet = {
  rpcUrl: process.env.NEXT_PUBLIC_ALCHEMY_MAIN,
  chainId: 137,
}

const testNet = {
  rpcUrl: process.env.NEXT_PUBLIC_ALCHEMY_TEST,
  chainId: 80001,
}

export function MintProvider({ children }) {
  const mint = useMintProvider()
  return <mintContext.Provider value={mint}>{children}</mintContext.Provider>
}

export const useMint = () => {
  return useContext(mintContext)
}

function useMintProvider() {
  const [useTestNet, setUseTestNet] = useState(false)

  async function checkNftOwnership(nftAddress, userAddress) {
    return alchemy.nft.checkNftOwnership(userAddress, [nftAddress])
  }

  async function getNftMetadata(nftAddress, tokenId) {
    return alchemy.nft.getNftMetadata(nftAddress, tokenId)
  }

  async function mint(tokenUri, nft) {
    const web3Modal = new Web3Modal({
      network: useTestNet ? testNet : mainNet,
      cacheProvider: true,
    })
    if (!web3Modal) {
      return
    }
    const connection = await web3Modal.connect()
    if (!connection) {
      return
    }
    const provider = new ethers.providers.Web3Provider(connection)
    if (!provider) {
      return
    }
    const signer = provider.getSigner()
    if (!signer) {
      return
    }
    const connectedAddress = await signer.getAddress()
    if (!connectedAddress) {
      return
    }
    let contract = new ethers.Contract(
      VehicleNFTAddress.address,
      VehicleNFT.abi,
      signer,
    )
    if (!contract) {
      return
    }
    const price = await contract.getPrice()
    const listingPrice = price.toString()
    if (!price) {
      return
    }
    let transaction = await contract.mintToken(tokenUri, {
      value: listingPrice,
    })
    await transaction.wait()
    let id = await contract.getTokenCount()
    return id.toNumber()
  }

  return {
    mint,
    checkNftOwnership,
    getNftMetadata,
  }
}
