// import React from 'react'

import FeaturedCollection from "./FeaturedCollection"
import Hero from "./Hero"
import HowItWorks from "./HowItWorks"
import Testimonials from "./Testimonials"
import ValueProposition from "./ValueProposition"

const HomeComp = () => {
  return (
    <div>
        <Hero />
        <FeaturedCollection />
        <ValueProposition />
        <HowItWorks />
        <Testimonials />
      
    </div>
  )
}

export default HomeComp
