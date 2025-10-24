import React from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import Home from './Home';
import MyCars from './MyCars';

function Container() {
    const navigate = useNavigate();
  return (
    <div className='flex flex-col min-h-[85vh] gap-4 p-4 items-center'>
        <div className='flex gap-4'>
            <button onClick={()=>navigate('/dashboard')} className='px-4 py-2 bg-black/70 rounded-lg text-white cursor-pointer'>
                Home
            </button>
            <button onClick={()=>navigate('/dashboard/mycars')} className='px-4 py-2 bg-black/70 rounded-lg text-white cursor-pointer'>
                My Cars
            </button>
        </div>
        <div>
            <Routes>
                <Route path='/' element={<Home/> } />
                <Route path='/mycars' element={<MyCars/>} />
            </Routes>
        </div>
    </div>
  )
}

export default Container