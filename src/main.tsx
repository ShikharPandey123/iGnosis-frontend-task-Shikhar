import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import './index.css'

async function boot() {
  if (import.meta.env.DEV) {
    const { worker } = await import('./mocks/browser')
    await worker.start({
      serviceWorker: { url: '/mockServiceWorker.js' },
      onUnhandledRequest: 'warn',
    })

    console.info('[MSW] worker started');
    console.info('[Starter] Open DevTools → Console and run:',
      "await (await fetch('/products?page=1&limit=8')).json()");
  }

  const router = createBrowserRouter([
    { path: '*', element: <App /> },
  ])

  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <RouterProvider router={router} future={{ v7_startTransition: true, v7_relativeSplatPath: true }} />
    </React.StrictMode>
  )
}

boot()
