import React from 'react'
import { Link } from 'react-router-dom'
import '../Style/Navbar.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export default function NavBarComponent() {
  return (
    <div>
     <nav className="navbar navbar-expand-sm navbar-light position-fixed" style={{margin:"0px"}}>
  <Link className="navbar-brand" to="">Pinch of yum!</Link>
  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarResponsive" aria-controls="navbarResponsive" aria-expanded="false" aria-label="Toggle navigation">
  <span className="navbar-toggler-icon"></span>
</button>


  <div className="collapse navbar-collapse" id="navbarResponsive">
    <ul className="navbar-nav ml-auto">
      <li className="nav-item active">
        <Link className="nav-link" to="/home">HOME</Link>
      </li>
      <li className="nav-item">
        <Link className="nav-link" to="/recipes">RECIPES</Link>
      </li>
      <li className="nav-item">
        <Link className="nav-link" to="/favorites">FAVORITES</Link>
      </li>
      <li className="nav-item">
        <Link className="nav-link" to="/trending">TRENDING</Link>
      </li>
      <li className="nav-item">
        <Link className="nav-link" to="/contactUs">CONTACT US</Link>
      </li>
    </ul>
  </div>
</nav>

    </div>
  )
}
