"use client"

import React from 'react'
import { FaArrowUp } from "react-icons/fa";
import {useState, useEffect} from "react"

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() =>{
        function toggleVisibility(){
            if(window.scrollY > 300){
                setIsVisible(true)
            }else{
                setIsVisible(false)
            }}
        
        window.addEventListener('scroll', toggleVisibility)

        return ()=>{
            window.removeEventListener('scroll', toggleVisibility)
        }
    },[])

    function scrollTop(){
        window.scrollTo({
            top:0,
            behavior: "smooth"
        })
    }

  return (
    <div>
        {isVisible && <div onClick={scrollTop} className='w-10 h-10 bg-pink-600 animate-pulse text-white rounded-full fixed bottom-8 right-8 flex items-center justify-center cursor-pointer
        hover:bg-pink-500 transition-all duration-300 shadow-lg'>
            <FaArrowUp/>
        </div>}
    </div>
  )
}

export default ScrollToTop