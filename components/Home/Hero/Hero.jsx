import Image from "next/image";
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";

const Hero = () => {
  return (
    <div className="w-full h-screen bg-blue-950 flex justify-center flex-col">
      <div className="w-[90%] md:w-[80%] grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mx-auto">
        {/* text content */}
        <div data-aos="fade-up">
          <p className="text-base sm:text-base md:text-xl text-white font-semibold">
            The Top Software Development Company
          </p>
          <h1
            className="text-white text-4xl md:text-6xl my-6 font-bold 
                lg:leading-14 "
          >
            Providing software solution for any{" "}
            <span className="text-yellow-300">business</span>
          </h1>
          <p className="text-gray-300 text-sm md:text-lg leading-6 mb-8">
            We are a full-service software development company that helps
            businesses of all sizes achieve their goals through innovative
            technology solutions.
          </p>
          <button className="px-6 py-3 bg-gradient-to-br from-purple-700 to-blue-500 rounded text-white transform transition duration-300 shadow-lg active:scale-[1.1] ">Discover More
            <FaArrowRightLong className="inline-block ml-2" />
          </button>
        </div>
        {/* image content */}
        <div data-aos="fade-down" data-aos-delay="150" className="mx-auto hidden lg:block">
            <Image src={"/images/hero.png"} alt="hero image" width={900} height={900}/>
        </div>
      </div>
    </div>
  );
};

export default Hero;
