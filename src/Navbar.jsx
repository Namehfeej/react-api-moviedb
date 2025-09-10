import React from 'react'
import { NavLink } from 'react-router'
import "./styles/navbar.css"

function Navbar() {
  return (
    <div className='navbar__container'>
      <ul>
        <li><NavLink to="/catalog">Catalog</NavLink></li>
        <li><NavLink to="/">Home</NavLink></li>
      </ul>
    </div>
  )
}

export default Navbar
