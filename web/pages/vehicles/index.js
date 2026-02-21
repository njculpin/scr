import React, { useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { useRouter } from 'next/router'
import useStore from '../../game/store'

import { HomeIcon } from '@heroicons/react/20/solid'

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Cars() {
  const router = useRouter()
  const cars = useStore((state) => state.cars)
  const actions = useStore((state) => state.actions)

  useEffect(() => {
    actions.fetchCars()
  }, [actions])

  const createCar = () => {
    const id = uuidv4()
    return router.push(`/vehicles/create`)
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
            </ol>
          </nav>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-center text-gray-900">
              Vehicles
            </h1>
            <p>Hot off the assembly line.</p>
          </div>
          <div>
            <button
              onClick={() => createCar()}
              className="bg-gatered px-4 py-2 text-white"
            >
              Create
            </button>
          </div>
        </div>
      </div>

      {/* Product grid */}
      <section
        aria-labelledby="products-heading"
        className="mx-auto max-w-2xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:max-w-7xl lg:px-8"
      >
        <h2 id="products-heading" className="sr-only">
          Vehicles
        </h2>

        <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
          {cars.map((product) => (
            <a
              key={product.id}
              href={`vehicles/${product.id}`}
              className="group p-4 grid grid-cols-1 bg-white shadow-sm"
            >
              <p className="text-xl font-bold mb-4">{product.name}</p>
              <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-200">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="w-full flex justify-between items-center">
                <p className="text-left font-bold">
                  Power {product.meta.power}
                </p>
                <p className="text-right">{product.created_at}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
