import React from 'react'
import Hero from '../components/sections/Hero'
import Header from '../components/Header'
import Footer from '../components/sections/Footer'
import ScrollSlider from '../components/sections/ScrollSlider'

const page = () => {
  return (
    <>
      <Header/>
      <Hero />
      <ScrollSlider/>
      <Footer/>
    </>

  )
}

export default page