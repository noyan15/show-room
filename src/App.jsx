import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LandingPage from './pages/LandingPage'
import { Routes,Route } from 'react-router-dom'
import Login from './modules/authModule/Login'
import Signup from './modules/authModule/Signup'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <Routes>
      <Route path='/' element={<LandingPage />} />
      <Route path='*' element={<div>404 Not Found</div>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/signup' element={<Signup/>} />
      <Route path='/dashboard/*' element={<Dashboard/>} />
    </Routes>
  )
}

export default App
