import Image from 'next/image'
import React from 'react'
import { BiSupport } from 'react-icons/bi'
import { FaRegFileCode } from 'react-icons/fa6'
import { GrResources } from 'react-icons/gr'

const WhyChooseUs = () => {
  return (
    <div className='dark:bg-gray-900 py-16 transition-all duration-500'>
        <div className="w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-10 ">
            {/* text content */}
            <div className="">
                <p className="text-base md:text-lg lg:text-2xl text-blue-700 dark:text-pink-500 font-bold uppercase">
                    Why Choose Us ?
                </p>
                <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold leading-8 mt-2 lg:leading-12'>We Provide Solutions That Help Your Business Grow</h1>
                <div className="w-full h-[1px] bg-gray-400 dark:bg-gray-600 my-8 "></div>
                <div className="sm:flex space-y-3 sm:space-y-0 items-center gap-6 my-8 ">
                    <div className="flex items-center w-16 h-16 outline-2 outline-gray-200 dark:outline-gray-700 rounded-full flex-col justify-center ">
                        <FaRegFileCode className='w-8 h-8 text-blue-700 dark:text-pink-500'/>
                    </div>
                    <div className="flex-1">
                        <h1 className="text-xl font-semibold leading-6">Free Integration</h1>
                        <p className="text-sm mt-2 text-gray-700 dark:text-gray-300">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                    </div>
                </div>
                <div className="sm:flex space-y-3 sm:space-y-0 items-center gap-6 my-8 ">
                    <div className="flex items-center w-16 h-16 outline-2 outline-gray-200 dark:outline-gray-700 rounded-full flex-col justify-center ">
                        <GrResources className='w-8 h-8 text-blue-700 dark:text-pink-500'/>
                    </div>
                    <div className="flex-1">
                        <h1 className="text-xl font-semibold leading-6">Premium Resources</h1>
                        <p className="text-sm mt-2 text-gray-700 dark:text-gray-300">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                    </div>
                </div>
                <div className="sm:flex space-y-3 sm:space-y-0 items-center gap-6 my-8 ">
                    <div className="flex items-center w-16 h-16 outline-2 outline-gray-200 dark:outline-gray-700 rounded-full flex-col justify-center ">
                        <BiSupport className='w-8 h-8 text-blue-700 dark:text-pink-500'/>
                    </div>
                    <div className="flex-1">
                        <h1 className="text-xl font-semibold leading-6">Unlimited Support</h1>
                        <p className="text-sm mt-2 text-gray-700 dark:text-gray-300">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                    </div>
                </div>
            </div>
            {/* image content */}
            <div data-aos="zoom-out" data-aos-anchor-replacement="top-center" className="">
                <Image src={"/images/wc.png"} alt="about image" width={800} height={800} className='object-contain'/>
            </div>
        </div>
    </div>
  )
}

export default WhyChooseUs