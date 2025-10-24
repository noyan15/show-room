import React from 'react'
import { Facebook, Instagram, Twitter } from 'lucide-react'

function Footer({setPage}) {
  return (
    <div className='bg-neutral-600 flex justify-between p-4'>
        <div className='text-white flex flex-col gap-4'>
            <Instagram />
            <Facebook />
            <Twitter />
        </div>
        <ul className='flex flex-col gap-4 text-white'>
            <li className='cursor-pointer' onClick={()=>setPage('home')}>Home</li>
            <li className='cursor-pointer' onClick={()=>setPage('about')}>About</li>
            <li className='cursor-pointer' onClick={()=>setPage('contact')}>Contact</li>
        </ul>
    </div>
  )
}

export default Footer