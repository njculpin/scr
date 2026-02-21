import React, { useState } from 'react'

export default function Chat(props) {
  const [message, setMessage] = useState('')
  const handleTextChange = (e) => {
    setMessage(e.target.value)
  }
  const handleSendMessage = () => {
    props.sendMessage(props.id, message, props.admin)
    setMessage('')
  }
  return (
    <div className="mt-4">
      <label
        htmlFor="comment"
        className="block text-sm font-medium text-gray-700"
      >
        Add your comment
      </label>
      <div className="mt-1">
        <textarea
          rows={4}
          name="comment"
          id="comment"
          className="block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm"
          value={message}
          onChange={handleTextChange}
        />
      </div>
      <div className="flex-shrink-0 mt-4 space-x-4 flex justify-between">
        <button
          onClick={() => handleSendMessage()}
          type="submit"
          className="inline-flex items-center rounded-md border border-transparent bg-black px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-800 focus:ring-offset-2"
        >
          Post
        </button>
        {props.admin && (
          <button
            onClick={() => props.setPending(props.id)}
            type="submit"
            className="inline-flex items-center rounded-md border border-transparent bg-gray-500 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-800 focus:ring-offset-2"
          >
            Pending
          </button>
        )}
        {props.admin && (
          <button
            onClick={() => props.setApprove(props.id)}
            type="submit"
            className="inline-flex items-center rounded-md border border-transparent bg-green-500 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-gray-800 focus:ring-offset-2"
          >
            Approve
          </button>
        )}
        {props.admin && (
          <button
            onClick={() => props.setReject(props.id)}
            type="submit"
            className="inline-flex items-center rounded-md border border-transparent bg-red-500 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-gray-800 focus:ring-offset-2"
          >
            Reject
          </button>
        )}
        {props.status != 'minted' && (
          <button
            onClick={() => props.setDelete(props.id)}
            type="submit"
            className="inline-flex items-center rounded-md border border-transparent bg-black px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-800 focus:ring-offset-2"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  )
}
