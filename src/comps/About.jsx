import React from 'react'
import bmw from '../../public/bmw.jpeg'

function About() {
  return (
    <div className='flex p-4 justify-between items-center gap-8 w-full h-[100%]'>
        <div className='w-[40vw] flex flex-col gap-4'>
            <h1 className='text-4xl'>
                About Us
            </h1>
            <p className='text-lg'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis, possimus perspiciatis impedit aliquam deleniti consectetur delectus, esse consequuntur sapiente, dolorum temporibus voluptates illo dolore obcaecati sed! Corrupti aperiam natus modi perspiciatis sed. Id eligendi accusantium dolores amet, perferendis hic cum nobis quos at deserunt odit sunt laboriosam sed rerum aliquam?
            </p>
        </div>
        <div>
            <img src={bmw} alt="" />
        </div>
    </div>
  )
}

export default About