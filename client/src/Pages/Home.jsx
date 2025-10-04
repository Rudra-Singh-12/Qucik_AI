import React from 'react'
import Navbar from '../Components/Navbar'
import Hero from '../Components/Hero'
import Tools from '../Components/Tools'
import Testimonials from '../Components/Testimonial'
import Plan from '../Components/Plan'
import Footer from '../Components/Footer'

const Home = () => {
    return (
        <>
            <Navbar />
            <Hero/>
            <Tools/>
            <Testimonials/>
            <Plan/>
            <Footer/>
        </>
    )
}

export default Home
