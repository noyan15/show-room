import React from 'react'
import car from '../../public/car.jpeg'
import { useNavigate } from 'react-router-dom'

function Home() {
    const navigate = useNavigate();
  return (
    <div className='flex flex-wrap justify-between items-center p-4 gap-4'>
        <div className='w-[40vw] '>
            <h1 className='text-4xl font-bold'>Welcome to ShowRoom</h1>
            <p className='text-lg mt-4'>Discover your dream car with us. Explore our extensive collection of vehicles, compare features, and find the perfect match for your lifestyle. Your journey to the perfect ride starts here!</p>
            <div onClick={()=>navigate('/login')}>
                <button className='bg-cyan-600 p-3 rounded-lg text-white mt-4'>Explore Cars</button>
            </div>
        </div>
        <div>

        </div><img src={car} alt="" />
    </div>
  )
}

export default Home