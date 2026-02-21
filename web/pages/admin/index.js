import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import useStore from '../../game/store'
import { HomeIcon } from '@heroicons/react/20/solid'
import { lastIndexOf } from 'lodash-es'
import { utils } from 'ethers'

const pages = [{ name: 'Admin', href: '/admin', current: false }]

export default function Admin() {
  const router = useRouter()
  const brands = useStore((state) => state.brands)
  const actions = useStore((state) => state.actions)
  const [walletAddress, setWalletAddress] = useState('')

  useEffect(() => {
    const checkNetwork = async () => {
      const provider = window.ethereum
      if (!provider) {
        console.log('Metamask is not installed, please install!')
      } else {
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
        window.ethereum.on('chainChanged', (_chainId) =>
          window.location.reload(),
        )
      }
    }

    checkNetwork()
  }, [])

  useEffect(() => {
    actions.fetchBrands()
  }, [actions])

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
              Admin
            </h1>
          </div>
        </div>
      </div>

      {/* Brands */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="sm:flex sm:items-center">
          <div className="sm:flex-auto">
            <h1 className="text-xl font-semibold text-gray-900">
              Brands Applications
            </h1>
            <p className="mt-2 text-sm text-gray-700">
              A list of all the users in your account including their name,
              title, email and role.
            </p>
          </div>
        </div>
        <div className="mt-8 flex flex-col">
          <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
            <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
              <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                <table className="min-w-full divide-y divide-gray-300">
                  <thead className="bg-gray-50">
                    <tr>
                      <th
                        scope="col"
                        className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6"
                      >
                        Name
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Primary Color
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Secondary Color
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Status
                      </th>
                      <th
                        scope="col"
                        className="relative py-3.5 pl-3 pr-4 sm:pr-6"
                      >
                        <span className="sr-only">Edit</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {brands.map((brand, index) => (
                      <tr key={lastIndexOf}>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm sm:pl-6">
                          <div className="flex items-center">
                            <div className="h-10 w-10 flex-shrink-0">
                              <img
                                className="h-10 w-10 rounded-full"
                                src={brand.imageUrl}
                                alt=""
                              />
                            </div>
                            <div className="ml-4">
                              <div className="font-medium text-gray-900">
                                {brand.name}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          <span
                            style={{
                              backgroundColor: brand.primaryColor,
                            }}
                            className="inline-flex rounded-full px-2 text-xs font-semibold leading-5 text-black"
                          >
                            {brand.primaryColor}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          <span
                            style={{
                              backgroundColor: brand.secondaryColor,
                            }}
                            className="inline-flex rounded-full px-2 text-xs font-semibold leading-5 text-black"
                          >
                            {brand.primaryColor}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          <span
                            style={{
                              backgroundColor: getStatusColor(brand.status),
                            }}
                            className="inline-flex rounded-full px-2 text-xs font-semibold leading-5 text-black"
                          >
                            {brand.status}
                          </span>
                        </td>
                        <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                          <Link href={`/admin/brands/${brand.id}`}>
                            <a
                              href="#"
                              className="text-indigo-600 hover:text-indigo-900"
                            >
                              Edit<span className="sr-only">, {brand.id}</span>
                            </a>
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
