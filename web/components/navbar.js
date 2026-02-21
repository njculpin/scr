import Link from 'next/link'
import { Disclosure } from '@headlessui/react'
import { useAuth } from '../context/auth'
import { RampInstantSDK } from '@ramp-network/ramp-instant-sdk'

const pages = [
  {
    label: 'vehicles',
    route: '/vehicles',
  },
]

function BuyTokensButton() {
  const auth = useAuth()
  const buyTokens = async () => {
    if (auth.account) {
      new RampInstantSDK({
        hostAppName: 'Sunset City Racers',
        hostLogoUrl: 'https://rampnetwork.github.io/assets/misc/test-logo.png',
        fiatValue: 25,
        fiatCurrency: 'USD',
        defaultAsset: 'MATIC_MATIC',
        userAddress: auth.account,
      })
        .on('*', (event) => console.log(event))
        .show()
    }
  }

  return (
    <>
      {auth.account ? (
        <button onClick={() => buyTokens()}>
          <a className="bg-polygonpurple flex flex-row space-x-4 items-center px-4 py-2">
            <h1 className="text-xl tracking-tight font-bold text-white">
              Buy Matic
            </h1>
          </a>
        </button>
      ) : (
        <button disabled onClick={() => buyTokens()}>
          <a className="bg-gray-800 flex flex-row space-x-4 items-center px-4 py-2">
            <h1 className="text-xl tracking-tight font-bold text-gray-900">
              Buy Matic
            </h1>
          </a>
        </button>
      )}
    </>
  )
}

function ConnectButton() {
  const auth = useAuth()
  return (
    <>
      {auth.account ? (
        <button>
          <a className="bg-gray-900 flex flex-row space-x-4 items-center px-4 py-2 w-32">
            <h1 className="text-xl tracking-tight font-bold text-white text-center w-full truncate">
              {auth.account}
            </h1>
          </a>
        </button>
      ) : (
        <button onClick={() => auth.connect()}>
          <a className="bg-gatered flex flex-row space-x-4 items-center px-4 py-2 w-32">
            <h1 className="text-xl tracking-tight font-bold text-white text-center w-full">
              Connect
            </h1>
          </a>
        </button>
      )}
    </>
  )
}

export default function Navbar() {
  return (
    <Disclosure as="nav" className="bg-white border-b">
      {({ open }) => (
        <>
          <div className="mx-auto px-2 sm:px-6 lg:px-8">
            <div className="relative flex justify-between h-16">
              <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                {/* Mobile menu button */}
                <Disclosure.Button className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-black hover:bg-fog focus:outline-none focus:ring-2 focus:ring-inset focus:ring-black">
                  <span className="sr-only">Open main menu</span>
                  {open ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5"
                      />
                    </svg>
                  )}
                </Disclosure.Button>
              </div>
              <div className="flex-1 flex items-center justify-center sm:items-stretch sm:justify-start">
                <div className="flex-shrink-0 flex items-center">
                  <Link href={'/'}>
                    <a>
                      <h1 className="font-bold text-xl text-black">
                        SUNSET CITY RACERS
                      </h1>
                    </a>
                  </Link>
                </div>
                <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                  {pages.map(function (page, index) {
                    return (
                      <Link key={index} href={page.route}>
                        <a className="border-transparent text-black hover:border-fog hover:text-fog inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                          {page.label}
                        </a>
                      </Link>
                    )
                  })}
                </div>
              </div>
              <div className="flex justify-between space-x-2">
                <ConnectButton />
                <BuyTokensButton />
              </div>
            </div>
          </div>
          <Disclosure.Panel className="sm:hidden">
            <div className="pt-2 pb-4 space-y-1">
              {pages.map(function (page, index) {
                return (
                  <Disclosure.Button
                    key={index}
                    as="a"
                    href={page.route}
                    className="bg-fog border-black text-fog block pl-3 pr-4 py-2 border-l-4 text-base font-medium"
                  >
                    {page.label}
                  </Disclosure.Button>
                )
              })}
            </div>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  )
}
