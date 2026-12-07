import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createRootRoute,
  createRoute,
  createRouter,
  ErrorComponent,
  Outlet,
  RouterProvider,
} from '@tanstack/react-router'

function FormLayout() {
  const [submissions, setSubmissions] = useState(0)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmissions((count) => count + 1)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Outlet />
      <p>Form submissions: <output>{submissions}</output></p>
    </form>
  )
}

const rootRoute = createRootRoute({ component: FormLayout })
const childRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  loader: () => {
    throw new Error('Example loader failure')
  },
  errorComponent: ErrorComponent,
})

const router = createRouter({ routeTree: rootRoute.addChildren([childRoute]) })
createRoot(document.getElementById('root')).render(<RouterProvider router={router} />)
