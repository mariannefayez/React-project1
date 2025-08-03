import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Layout from './assets/Component/Layout/Layout'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Gallery from './assets/Component/Gallery/Gallery'
import Home from './assets/Component/Home/Home'
import ContactUs from './assets/Component/ContactUs/ContactUs'



function App() {
 let routs= createBrowserRouter([{
     path: "",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> }, 
      { path: "home", element: <Home /> },
      { path: "contactus", element: <ContactUs /> },
      { path: "gallery", element: <Gallery /> },


    ]
  }])

  return (
    <>
    <RouterProvider router={routs}></RouterProvider>
    </>
  )
}

export default App
