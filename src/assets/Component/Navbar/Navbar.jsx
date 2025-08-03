import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (

    <>
<nav className="navbar fixed-top navbar-expand-lg text-white">
  <div className="container">
    <NavLink className="navbar-brand text-white logo fw-bolder" to="home">Resturant</NavLink>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <NavLink className="nav-link text-white " aria-current="page" to="home">Home</NavLink>
        </li>
        
         
        <li className="nav-item">
          <NavLink className="nav-link text-white" to="gallery">Gallery</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white" to="contactus">Contact Us</NavLink>
        </li> 
       
      </ul>
      
    </div>
  </div>
</nav>

   </>
  )
}
