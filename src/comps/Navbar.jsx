import React from 'react'
import { useNavigate } from 'react-router-dom'

function Navbar({setPage}) {
    const navigate = useNavigate();
    
  return (
    <div className='flex bg-black/70 text-white justify-between items-center p-4'>
        <h1 className='text-lg'>
            ShowRoom
        </h1>
        <ul className='flex gap-3'>
            <li className='cursor-pointer' onClick={() => setPage('home')}>Home</li>
            <li className='cursor-pointer' onClick={() => setPage('about')}>About</li>
            <li className='cursor-pointer' onClick={() => setPage('contact')}>Contact</li>
        </ul>
        <div className='flex gap-4'>
            <button onClick={()=>navigate('/login')} className='p-2 bg-cyan-600 rounded-lg'>Login</button>
            <button onClick={()=>navigate('/signup')} className='p-2 bg-cyan-600 rounded-lg'>Sign Up</button>
        </div>
    </div>
  )
}

export default Navbar