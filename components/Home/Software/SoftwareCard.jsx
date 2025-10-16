import Image from 'next/image'
import React from 'react'
import { FaArrowRightLong } from 'react-icons/fa6'

const SoftwareCard = ({icon,title}) => {
  return (
    <div className='bg-green-100 dark:bg-green-800 p-6 rounded-lg cursor-pointer shadow-2xl transform transition-all duration-500 hover:scale-[1.05] '>
        <Image src={icon} alt='icon'  width={50} height={50}/>
        <h1 className='font-semibold  text-lg mt-6'>{title}</h1>
        <p className='text-sm mt-2 text-gray-700 dark:text-gray-300'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet, deleniti nemo expedita aliquam ipsum harum ratione?</p>
        <button className='py-2 px-6 text-sm shadow-lg cursor-pointer text-white mt-6 bg-blue-800 rounded-3xl transform transition-all duration-300 active:scale-[1.1]'>
            Read More
            <FaArrowRightLong className='inline-block ml-2 '/>
        </button>
    </div>
  )
}

export default SoftwareCard