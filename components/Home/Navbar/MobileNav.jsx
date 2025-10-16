import { NavLinks } from '@/constants/constant'
import Link from 'next/link'
import React from 'react'
import { CgClose } from 'react-icons/cg'

const MobileNav = ({showNav,closeNav}) => {

    const displayNav = showNav ? "translate-x-0" : "translate-x-[-100%]";

  return (
    <div>
        {/* overlay */}
        <div className={`${displayNav} fixed inset-0 bg-black opacity-70 transition-all duration-500 transform z-[1000] w-full h-screen`}></div>
        {/* navlinks */}
        <div className={` ${displayNav} transform h-full transition-all duration-300 delay-500 text-white fixed sm:items-center flex justify-center flex-col
        w-[80%] sm:w-[60%] bg-blue-900 z-[1020] space-y-6`}>
            {
                NavLinks.map((link) => {
                    return(
                        <Link href={link.url} key={link.id}>
                            <p className='text-white text-lg ml-12 sm:ml-0 border-b-[1.5px] border-white w-fit cursor-pointer sm:text-[30px] sm:space-y-40'>{link.label}</p>
                        </Link>
                    )
                })
            }
            {/* close icon */}
            <CgClose onClick={closeNav} className='w-8 h-8 sm:h-14 sm:w-14 text-white absolute top-4 right-4 cursor-pointer'/>
        </div>
    </div>
  )
}

export default MobileNav