import React from 'react'
import CarCard from '../../comps/CarCard'

function Home() {
    var carsData = [
        {
            name: 'Civic',
            model: '2005',
            color: 'Blue',
            price: '$10,000',
            horsepower: '100',
            fuelAverage: '11',
            carType: 'Sedan',
        },
        {
            name: 'Corolla',
            model: '2005',
            color: 'Blue',
            price: '$10,000',
            horsepower: '100',
            fuelAverage: '11',
            carType: 'Sedan',
        },
        {
            name: 'Camry',
            model: '2005',
            color: 'Blue',
            price: '$10,000',
            horsepower: '100',
            fuelAverage: '11',
            carType: 'Sedan',
        },
        {
            name: 'Accord',
            model: '2005',
            color: 'Blue',
            price: '$10,000',
            horsepower: '100',
            fuelAverage: '11',
            carType: 'Sedan',
        },

    ]
  return (
    <div className='flex flex-wrap gap-4 justify-center'>
        {
            carsData.map((car) => {
                return (
                    <CarCard car={car} />
                )
            })
        }
    </div>
  )
}

export default Home