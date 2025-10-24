import React from 'react'
import Header from '../comps/Header'
import Footer from '../comps/Footer'
import Container from '../modules/carsModule/Container'

function Dashboard() {
  return (
    <div>
        <Header />

        <div>
            <Container />
        </div>

        <Footer />
    </div>
  )
}

export default Dashboard