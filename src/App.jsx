import React from 'react'
import Home from './Components/Home/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Fruits from './Components/Fruits/Fruits'
import Dairy from './Components/Dairy/Dairy'
import Meet from './Components/Meet/Meet'
import AllProducts from './Components/AllProducts/AllProducts'
import Layout from './Components/Layout/Layout'

function App() {
  const router = createBrowserRouter(
    [
      {
        path: '/',
        element: <Layout />,
        children: [
          { path: '/', element: <Home /> },
          { path: '/fruits', element: <Fruits /> },
          { path: '/dairy', element: <Dairy /> },
          { path: '/meet', element: <Meet /> },
          { path: '/allproducts', element: <AllProducts /> }
        ],
      },
    ],
    {
      basename: '/Grocery-Store', // 👈 هنا المهم
    }
  );

  return <RouterProvider router={router} />
}

export default App
