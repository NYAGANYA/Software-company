import Image from 'next/image'
import React from 'react'
import { FaArrowRightLong } from 'react-icons/fa6'

const About = () => {
  return (
    <div className='dark:bg-gray-900 transition-all duration-500'>
    <div className='w-[80%] m-auto py-16  grid grid-cols-1 lg:grid-cols-2 gap-10 items-center'>
        <div data-aos="zoom-in" data-aos-anchor-replacement="top-center" className="">
            <Image src={"/images/about.png"} alt="about image" width={600} height={600} className='object-contain'/>
        </div>
        <div className="">
            <p className="text-base md:text-lg lg:text-2xl text-blue-700 dark:text-pink-500 font-bold uppercase">
                About us
            </p>
            <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold leading-8 mt-2 lg:leading-12'>Innovations Excellence Building Digital Future Together </h1>
            <p
            className='text-sm mt-3 md:text-lg text-gray-700 dark:text-gray-300'
            >Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet, deleniti nemo expedita aliquam ipsum harum ratione? Ea odit quis accusamus?</p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 items-center gap-5 ">
                <div className="flex items-center gap-4">
                    <Image src={"/images/a1.png"} alt='icon' width={50} height={50} className='object-contain'/>
                    <h1 className="text-xl  font-semibold leading-6 ">IT Infrastructure<br />Management</h1>
                </div>
                <div className="flex items-center gap-4">
                    <Image src={"/images/a2.png"} alt='icon' width={50} height={50} className='object-contain'/>
                    <h1 className="text-xl  font-semibold leading-6 ">Cloud Computing<br />Service Provide</h1>
                </div>
                <div className="flex items-center gap-4">
                    <Image src={"/images/a3.png"} alt='icon' width={50} height={50} className='object-contain'/>
                    <h1 className="text-xl font-semibold leading-6 ">Custom Software<br />Development</h1>
                </div>
                <div className="flex items-center gap-4">
                    <Image src={"/images/a4.png"} alt='icon' width={50} height={50} className='object-contain'/>
                    <h1 className="text-xl font-semibold leading-6 ">Instant Support<br />Any Queries</h1>
                </div>
            </div>
            <button className='py-2 px-6 shadow-lg cursor-pointer text-white mt-8 bg-blue-800 rounded-3xl transform transition-all duration-300 active:scale-[1.1]'>
                About More
                <FaArrowRightLong className='inline-block ml-2 '/>
            </button>
        </div>
    </div>
    </div>
  )
}

export default About