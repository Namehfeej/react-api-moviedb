import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Catalog from '../Catalog'
import Home from '../Home'
import MovieDetails from '../MovieDetails'

function AppRoutes() {
  return (
    <BrowserRouter>
        <Routes>

                <Route index path="/" element={<Home />} />
                <Route path="/catalog" element={<Catalog />} />
                <Route path="/movie/detail/:id" element={<MovieDetails />}/>
            
        </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
