import React from 'react'
import { FaArrowRightLong } from 'react-icons/fa6'
import ServiceCard from './ServiceCard'

const Services = () => {
  return (
    <div className='py-16 dark:bg-gray-900'>
        <div className="w-[80%] m-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div>
                <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-blue-700 dark:text-pink-500">WHAT WE PROVIDE</h1>
                <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold mt-1'>Provide High Quality Of Software Services</h1>
                </div>
                <div className="lg:ml-auto hidden lg:block">
                    <button className='px-5 py-2 text-white cursor-pointer transform active:scale-[1.1] rounded shadow-lg bg-blue-800 hover:bg-blue-900 transition-all duration-300 '>All Services
                        <FaArrowRightLong className='inline-block ml-2 '/>
                    </button>
                </div>
            </div>
            <div className="grid grid-col-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
                <div data-aos="fade-right"  data-aos-anchor-placement="top-center" ><ServiceCard image="/images/s1.png" title="Custom Softwares Development" /></div>
                <div data-aos="fade-right" data-aos-delay="100" data-aos-anchor-placement="top-center"><ServiceCard image="/images/s2.png" title="Website Design and Development" /></div>
                <div data-aos="fade-right" data-aos-delay="100" data-aos-anchor-placement="top-center"><ServiceCard image="/images/s3.png" title="Cloud Computing and Hosting Services" /></div>
                <div data-aos="fade-right" data-aos-delay="100" data-aos-anchor-placement="top-center"><ServiceCard image="/images/s4.png" title="AI and Machine learning Integration" /></div>
                <div data-aos="fade-right" data-aos-delay="100" data-aos-anchor-placement="top-center"><ServiceCard image="/images/s5.png" title="Android and IOS app development" /></div>
                <div data-aos="fade-right" data-aos-delay="100" data-aos-anchor-placement="top-center"><ServiceCard image="/images/s6.png" title="3D Graphics and Vector designing" /></div>
            </div>
        </div>
    </div>
  )
}

export default Services