import React from 'react'
import About from './About'
import MySkill from './component/Services'
import Services from './component/Services'
import OurClient from './component/OurClient'
import Contact from './component/Contact'


const Home = () => {
  return (
    <div>
      <About/>
        <Services/>
      <OurClient/>
      <Contact/>
      
    </div>
  )
}

export default Home
