import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './layout/layout'
import TodoAsync from './pages/todoAsync/todoAsync'
import TodoSync from './pages/todoSync/todoSync'
import GetByIdAsync from './pages/getByIdAsync/getByIdAsync'

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <TodoAsync />
        },
        {
          path: "todosync",
          element: <TodoSync />
        },
        {
          path:"getbyidasync/:id",
          element:<GetByIdAsync/>
        }
      ]
    }
  ])
  return <RouterProvider router={router} />
}
export default App
