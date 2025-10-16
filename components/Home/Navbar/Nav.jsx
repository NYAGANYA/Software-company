"use client";

import TogglerTheme from "@/components/Helper/TogglerTheme";
import { NavLinks } from "@/constants/constant";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { GrTechnology } from "react-icons/gr";
import { HiBars3BottomRight } from "react-icons/hi2";

const Nav = ({openNav}) => {

    const [navBg, setNavBg] = useState(false);

    useEffect(()=>{
        function handleScroll(){
            if(window.scrollY > 50){
                setNavBg(true)
            }else{
                setNavBg(false)
            }}

        window.addEventListener('scroll', handleScroll)

        return ()=>{
            window.removeEventListener('scroll', handleScroll)
        }
    },[])

  return (
    <div className={`transition-all duration-400 w-full h-[11vh] fixed z-[100] ${navBg ? "bg-blue-900 shadow-sm": ""}`}>
      <div className="flex items-center h-full w-[90%] xl:w-[80%] justify-between mx-auto">
        {/* logo */}
        <div className="flex items-center space-x-2 cursor-pointer">
          <div className="flex items-center justify-center w-10 h-10 flex-col bg-pink-500 rounded-full">
            <GrTechnology className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl  md:text-2xl text-white font-bold">
            Ghost
          </h1>
        </div>
        {/* nav-links */}
        <div className="hidden lg:flex items-center space-x-10">
          {NavLinks.map((link) => {
            return (
              <Link
                href={link.url}
                key={link.id}
                className="text-white text-md  hover:text-pink-500 transition-all duration-400"
              >
                {link.label}
              </Link>
            );
          })}
        </div>
        {/* button */}
        <div className="flex items-center space-x-4">
            <button className="px-2.5 hidden sm:block shadow-lg py-2 bg-gradient-to-br from-purple-600 to-blue-500 rounded text-white font-semibold transform active:scale-[1.1] transition-all duration-300 cursor-pointer">Create Account</button>
            <TogglerTheme/>
            <HiBars3BottomRight onClick={openNav} className="w-8 h-8 text-white lg:hidden cursor-pointer" />
        </div>
      </div>
    </div>
  );
};

export default Nav;
