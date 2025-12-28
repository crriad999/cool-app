import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <nav class="py-5">
        <div class="container flex justify-between items-center m-auto">
            <a href="#">
                <img src="/logo.png" alt="logo" />
            </a>
            <ul class="flex gap-15 text-xl font-medium text-gray-500">
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/about">ABOUT US</Link>
                </li>
                <li>
                    <Link to="/">Portfolio </Link>
                 </li>
                <li>
                    <Link to="/">BLOG</Link>
                </li>
                <li>
                    <Link to="/">PRICING</Link>
                </li>
                <li>
                    <Link to="/">SERVICES</Link>
                </li>
                <li>
                    <Link to="/">CONTACT</Link>
                </li>
            </ul>
        </div>
    </nav>
  )
}

export default Navbar
