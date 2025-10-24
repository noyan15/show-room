import React, { useState } from 'react'
import Navbar from '../comps/Navbar'
import Footer from '../comps/Footer'
import Home from '../comps/Home'
import About from '../comps/About'
import Contact from '../comps/Contact'

function LandingPage() {
    const [page,setPage] = useState('home');
  return (
    <div>
        <Navbar setPage={setPage} />
        <div className='min-h-[78vh]'>
            { page === 'home' && <Home />}
           { page === 'about' && <About />}
            { page === 'contact' && <Contact />}
        </div>
        <Footer setPage={setPage} />
    </div>
  )
}

export default LandingPage