import Image from 'next/image'
import React from 'react'
import { GoArrowUpRight } from 'react-icons/go'

const ServiceCard = ({image,title}) => {
  return (
    <div className='p-6 cursor-pointer hover:bg-blue-800 bg-gray-200 dark:bg-blue-950 shadow-2xl rounded-xl
    transition-all duration-500 group'>
      <Image src={image} alt={title} width={60} height={60} className='object-contain'/>
      <h1 className='text-lg font-semibold mt-5 mb-2 group-hover:text-white transition-all duration-500'>{title}</h1>
      <p className='text-sm text-gray-600 dark:text-gray-300 group-hover:text-gray-300 transition-all duration-300'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem quae at repellendus excepturi incidunt provident deleniti, illum harum quod labore?</p>
      <div className="text-sm mt-6 flex items-center gap-1 group-hover:text-white transition-all duration-500">
        <span>Learn More</span>
        <GoArrowUpRight/>
      </div>
    </div>
  )
}

export default ServiceCard