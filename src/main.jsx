import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Root from './frontend/pages/Root/Root.jsx'
import Home from './frontend/pages/Home/Home.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: '/my-plants',
        Component: () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Plants - Coming Soon!</h1></div>
      },
      {
        path: '/blogs',
        Component: () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold text-gray-900 dark:text-white">Blogs - Coming Soon!</h1></div>
      },
      {
        path: '/contact',
        Component: () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold text-gray-900 dark:text-white">Contact - Coming Soon!</h1></div>
      },
      {
        path: '/login',
        Component: () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold text-gray-900 dark:text-white">Login - Coming Soon!</h1></div>
      },
      // Footer service routes
      {
        path: '/services/plant-care',
        Component: () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold text-gray-900 dark:text-white">Plant Care Guide - Coming Soon!</h1></div>
      },
      {
        path: '/services/weather',
        Component: () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold text-gray-900 dark:text-white">Weather Updates - Coming Soon!</h1></div>
      },
      {
        path: '/services/crop-planning',
        Component: () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold text-gray-900 dark:text-white">Crop Planning - Coming Soon!</h1></div>
      },
      {
        path: '/services/consultation',
        Component: () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold text-gray-900 dark:text-white">Expert Consultation - Coming Soon!</h1></div>
      },
      // Footer resource routes
      {
        path: '/resources/knowledge',
        Component: () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold text-gray-900 dark:text-white">Knowledge Base - Coming Soon!</h1></div>
      },
      {
        path: '/resources/tutorials',
        Component: () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold text-gray-900 dark:text-white">Video Tutorials - Coming Soon!</h1></div>
      },
      {
        path: '/resources/forum',
        Component: () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold text-gray-900 dark:text-white">Community Forum - Coming Soon!</h1></div>
      },
      {
        path: '/resources/app',
        Component: () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold text-gray-900 dark:text-white">Download App - Coming Soon!</h1></div>
      },
      // Footer legal routes
      {
        path: '/privacy',
        Component: () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold text-gray-900 dark:text-white">Privacy Policy - Coming Soon!</h1></div>
      },
      {
        path: '/terms',
        Component: () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold text-gray-900 dark:text-white">Terms of Service - Coming Soon!</h1></div>
      },
      {
        path: '/cookies',
        Component: () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold text-gray-900 dark:text-white">Cookie Policy - Coming Soon!</h1></div>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
