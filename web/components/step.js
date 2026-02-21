import React from 'react'
export default function Step(props) {
  return (
    <div className="flex flex-col p-2 m-2">
      <label className="text-xs w-full text-left mb-2 font-bold">
        {props.label}
      </label>
      <div className="flex flex-row space-x-2">
        <button
          className="border focus:ring-indigo-500 focus:border-indigo-500 flex w-16 sm:text-sm border-gray-300 px-4 rounded-full justify-center items-center"
          onClick={() =>
            props.handleValueChange({
              id: props.id,
              value: props.value - props.increment,
            })
          }
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z"
              clipRule="evenodd"
            />
          </svg>
        </button>
        <div className="flex justify-center items-center w-24 sm:text-sm border-gray-400 px-4 rounded-full text-center">
          <p>{props.value}</p>
        </div>
        <button
          className="border focus:ring-indigo-500 focus:border-indigo-500 flex w-16 sm:text-sm border-gray-300 px-4 rounded-full justify-center items-center h-8"
          onClick={() =>
            props.handleValueChange({
              id: props.id,
              value: props.value + props.increment,
            })
          }
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}
