import React from 'react'
import car2 from '../../public/car2.jpeg'

function Contact() {
  return (
    <div className='flex p-4 justify-between items-center '>
        <div className='flex flex-col gap-3 '>
            <h1 className='text-4xl text-emerald-600'>Contact Us</h1>
            <p>
                For inquiries, support, or feedback, please reach out to us at <a href="mailto:8Fwz8@example.com">8Fwz8@example.com</a>.
            </p>
        </div>
        <div>
            <img src={car2} alt="" />
        </div>
    </div>
  )
}

export default Contact