import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-100">

      <div className="bg-white shadow-md">
        <div className="max-w-5xl mx-auto flex gap-6 p-4">
          <Link to="/">
            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
              Async
            </button>
          </Link>

          <Link to="todosync">
            <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
              Sync
            </button>
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto p-6">
        <Outlet />
      </div>

    </div>
  )
}

export default Layout