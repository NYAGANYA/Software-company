"use client";

import React, { useState } from 'react'
import Nav from './Nav'
import MobileNav from './MobileNav'

const ResponsiveNavbar = () => {

    const [showMobileNav, setShowMobileNav] = useState(false);

    const openMobileNavHandler = () => setShowMobileNav(true);
    const closeMobileNavHandler = () => setShowMobileNav(false);    

  return (
    <div>
        <Nav openNav={openMobileNavHandler}/>
        <MobileNav showNav={showMobileNav} closeNav={closeMobileNavHandler}/>
    </div>
  )
}

export default ResponsiveNavbar