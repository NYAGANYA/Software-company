import React from 'react'
import SoftwareCard from './SoftwareCard'

const Software = () => {
  return (
    <div className='dark:bg-gray-900 py-16 transition-all duration-500'>
        <div className="text-center ">
            <h1 className='text-base md:text-xl lg:text-2xl font-bold text-blue-700 dark:text-pink-500 uppercase'>Softwares</h1>
            <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold leading-8 mt-2 lg:leading-12'>Our Software Products</h1>
        </div>
        <div className="w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 items-center mt-16">
            <div data-aos="fade-up" data-aos-anchor-replacement="top-center"><SoftwareCard icon="/images/i1.png" title="Best Marketing Software" /></div>
            <div data-aos="fade-up" data-aos-anchor-replacement="top-center" data-aos-delay="100"><SoftwareCard icon="/images/i2.png" title="Product Sales Software" /></div>
            <div data-aos="fade-up" data-aos-anchor-replacement="top-center" data-aos-delay="200"><SoftwareCard icon="/images/i3.png" title="Best Marketing Software" /></div>
        </div>
    </div>
  )
}

export default Software