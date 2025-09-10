import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router'
import Trending from './Trending'


function Home() {
  return (
    <>  
        <Navbar />
               <h1>MOVIES</h1> 
                <h2>🔥🔥 Trending 🔥🔥</h2>
        <Outlet />
        <Trending />
    </>

  )
}

export default Home
