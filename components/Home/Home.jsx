"use client"

import React, { use } from 'react'
import Hero from './Hero/Hero'
import Services from './Services/Services'
import About from './About/About'
import WhyChooseUs from './WyChooseUs/WhyChooseUs'
import Software from './Software/Software'
import Projects from './Projects/Projects'
import Reviews from './Reviews/Reviews'
import Blog from './Blog/Blog'
import Contact from './Contact/Contact'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

const Home = () => {

  useEffect(() => {
    async function aosInit(){
      await import("aos");

    AOS.init({
      duration: 1000,
      once: false,
      easing:"ease",
      anchorPlacement: 'top-bottom',
    });
  }

  aosInit();
  },[])

  return (
    <div className='overflow-hidden'>
        <Hero/>
        <Services/>
        <About/>
        <WhyChooseUs/>
        <Software/>
        <Projects/>
        <Reviews/>
        <Blog/>
        <Contact/>
    </div>
  )
}

export default Home