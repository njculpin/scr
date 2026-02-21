import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Chat from '../../../components/brands/chat'
import useStore from '../../../game/store'
import axios from 'axios'
import { HomeIcon } from '@heroicons/react/20/solid'
import { utils } from 'ethers'

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

const pages = [{ name: 'Admin', href: '/admin', current: false }]

export default function Admin() {
  const router = useRouter()
  const brands = useStore((state) => state.brands)
  const actions = useStore((state) => state.actions)
  const [brand, setBrand] = useState(null)
  console.log(brands)

  useEffect(() => {
    const checkNetwork = async () => {
      const provider = window.ethereum
      if (!provider) {
        console.log('Metamask is not installed, please install!')
      }
      const maticChainId = utils.hexValue(137)
      const chainId = await provider.request({ method: 'eth_chainId' })
      if (chainId === maticChainId) {
        console.log('correct network')
      } else {
        console.log('wrong network')
        try {
          await provider.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: maticChainId }],
          })
          console.log('You have succefully switched to Polygon Network')
        } catch (switchError) {
          // This error code indicates that the chain has not been added to MetaMask.
          if (switchError.code === 4902) {
            console.log(
              'This network is not available in your metamask, please add it',
            )
            window.ethereum.request({
              method: 'wallet_addEthereumChain',
              params: [
                {
                  chainId: utils.hexValue(137),
                  rpcUrls: [`https://polygon-rpc.com/`],
                  chainName: 'Matic Mainnet',
                  nativeCurrency: {
                    name: 'MATIC',
                    symbol: 'MATIC',
                    decimals: 18,
                  },
                  blockExplorerUrls: ['https://polygonscan.com/'],
                },
              ],
            })
          }
          console.log('Failed to switch to the network')
        }
      }
    }
    checkNetwork()
    window.ethereum.on('chainChanged', (_chainId) => window.location.reload())
  }, [])

  useEffect(() => {
    actions.fetchBrands()
  }, [actions])

  useEffect(() => {
    const thisBrand = brands.find((x) => x.id === router.query.id)
    setBrand(thisBrand)
  }, [brands, router.query.id])

  const setDelete = (id) => {
    return axios
      .delete('/api/brands', { data: { id: id } })
      .then((res) => {
        console.log(res)
        if (res.data.status === 'success') {
          actions.fetchBrands()
        }
      })
      .catch((err) => {
        console.log(err)
      })
  }

  const setPending = (id) => {
    return axios
      .put('/api/brands', { id: id, status: 'pending' })
      .then((res) => {
        if (res.data.status === 'success') {
          actions.fetchBrands()
        }
      })
      .catch((err) => {
        console.log(err)
      })
  }

  const setApprove = (id) => {
    return axios
      .put('/api/brands', { id: id, status: 'approved' })
      .then((res) => {
        if (res.data.status === 'success') {
          actions.fetchBrands()
        }
      })
      .catch((err) => {
        console.log(err)
      })
  }

  const setReject = (id) => {
    return axios
      .put('/api/brands', { id: id, status: 'rejected' })
      .then((res) => {
        if (res.data.status === 'success') {
          actions.fetchBrands()
        }
      })
      .catch((err) => {
        console.log(err)
      })
  }

  const sendMessage = (id, message, admin) => {
    const brand = brands.find((x) => x.id === id)
    const history = brand.history ? brand.history : []
    const date = new Date()
    const newHistory = [
      ...history,
      { comment: message, date: date.toString(), admin: admin },
    ]
    return axios
      .put('/api/brands', { id: id, history: newHistory })
      .then((res) => {
        if (res.data.status === 'success') {
          actions.fetchBrands()
        }
      })
      .catch((err) => {
        console.log(err)
      })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return '#F8FAFC'
      case 'rejected':
        return '#F23005'
      case 'approved':
        return '#84CC16'
    }
  }

  if (!brand) {
    return <div></div>
  }
  return (
    <div className="bg-gray-50">
      <div className="bg-white">
        <div className="mx-auto max-w-7xl py-16 px-4 sm:px-6 lg:px-8 flex justify-between items-end">
          <nav className="flex h-12 p-1" aria-label="Breadcrumb">
            <ol
              role="list"
              className="flex space-x-4 rounded-md bg-white px-6 shadow"
            >
              <li className="flex">
                <div className="flex items-center">
                  <a href="\" className="text-gray-400 hover:text-gray-500">
                    <HomeIcon
                      className="h-5 w-5 flex-shrink-0"
                      aria-hidden="true"
                    />
                    <span className="sr-only">Home</span>
                  </a>
                </div>
              </li>
              {pages.map((page) => (
                <li key={page.name} className="flex">
                  <div className="flex items-center">
                    <svg
                      className="h-full w-6 flex-shrink-0 text-gray-200"
                      viewBox="0 0 24 44"
                      preserveAspectRatio="none"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path d="M.293 0l22 22-22 22h1.414l22-22-22-22H.293z" />
                    </svg>
                    <a
                      href={page.href}
                      className="ml-4 text-sm font-medium text-gray-500 hover:text-gray-700"
                      aria-current={page.current ? 'page' : undefined}
                    >
                      {page.name}
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          </nav>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Brand Application
            </h1>
          </div>
        </div>
      </div>

      {/* Product grid */}
      <section
        aria-labelledby="products-heading"
        className="mx-auto max-w-2xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:max-w-7xl lg:px-8"
      >
        <h2 id="products-heading" className="sr-only">
          Brands
        </h2>

        <div
          key={brand.id}
          className="group border p-4 grid grid-cols-2 gap-8 bg-white"
        >
          <div>
            <p className="text-xs mb-4">{brand.id}</p>
            <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-200">
              <img
                src={brand.imageUrl}
                alt={brand.name}
                className="h-full w-full object-cover object-center group-hover:opacity-75"
              />
            </div>
            <p className="mt-4 text-md font-bold text-gray-900">{brand.name}</p>
            <p className="mt-1 text-sm font-medium text-gray-900">
              {brand.tokenURI}
            </p>
            <div className="w-full grid grid-cols-2 gap-4 mt-4">
              <p
                style={{
                  backgroundColor: brand.primaryColor,
                }}
                className="mt-1 text-sm font-medium px-4 py-2 rounded-full text-white"
              >
                {brand.primaryColor}
              </p>
              <p
                style={{
                  backgroundColor: brand.secondaryColor,
                }}
                className="mt-1 text-sm font-medium px-4 py-2 rounded-full text-white"
              >
                {brand.secondaryColor}
              </p>
            </div>
            <div
              style={{ backgroundColor: getStatusColor(brand.status) }}
              className="mt-4 border p-2 w-full"
            >
              <p className="w-full flex justify-center">{brand.status}</p>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flow-root overflow-y-auto h-96 w-full rounded-md border border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm">
              <ul role="list" className="-mb-8 p-8">
                {brand.history?.map((event, eventIdx) => (
                  <li key={eventIdx}>
                    <div className="relative pb-8">
                      <div className="relative flex space-x-3">
                        <div
                          style={
                            event.admin
                              ? { backgroundColor: '#F8FAFC' }
                              : { backgroundColor: '#ffffff' }
                          }
                          className="p-2 rounded-sm w-full"
                        >
                          <div>
                            <p className="text-md font-bold text-gray-800">
                              {event.comment}
                            </p>
                          </div>
                          <div className="whitespace-nowrap text-sm text-gray-500">
                            {event.date}
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <Chat
              admin
              id={brand.id}
              setDelete={setDelete}
              sendMessage={sendMessage}
              setPending={setPending}
              setApprove={setApprove}
              setReject={setReject}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
