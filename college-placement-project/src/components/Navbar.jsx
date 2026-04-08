import React from 'react'
import '../App.css';
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div className='nav-section flex justify-between items-center'>
        <div className='text-xl font-bold text-[#1e293b]'>
            College Placement
        </div>

        <div className='flex gap-10 text-xl font-bold'>
            <Link to='/' className='active-link'>Home</Link>
            <Link to='/login' className='home-login-link'>Login</Link>
            <Link to='/register' className='home-register-link'>Register</Link>
        </div>
    </div>
  )
}
