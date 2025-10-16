import Image from "next/image";
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";

const Projects = () => {
  return (
    <div className="dark:bg-gray-900 py-16 transition-all duration-500">
      <div className="w-[80%] m-auto">
        {/* heading */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-blue-700 dark:text-pink-500">
              LATEST PROJECTS
            </h1>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-1">
                Our Recent Completed Projects
            </h1>
          </div>
          <div className="lg:ml-auto hidden lg:block">
            <button className="px-5 py-2 text-white cursor-pointer transform active:scale-[1.1] rounded shadow-lg bg-blue-800 hover:bg-blue-900 transition-all duration-300 ">
              All Projects
              <FaArrowRightLong className="inline-block ml-2 " />
            </button>
          </div>
        </div>

        {/* project cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            <div data-aos="fade-up" data-aos-anchor-replacement="top-center" >
                <Image src={"/images/p1.png"} alt="project image" width={400} height={400} className="object-contain rounded-lg shadow-2xl"/>
            </div>
            <div data-aos="fade-up" data-aos-anchor-replacement="top-center" data-aos-delay="100">
                <Image src={"/images/p2.png"} alt="project image" width={400} height={400} className="object-contain rounded-lg shadow-2xl"/>
            </div>
            <div data-aos="fade-up" data-aos-anchor-replacement="top-center" data-aos-delay="200">
                <Image src={"/images/p3.png"} alt="project image" width={400} height={400} className="object-contain rounded-lg shadow-2xl"/>
            </div>
            <div data-aos="fade-up" data-aos-anchor-replacement="top-center" data-aos-delay="300">
                <Image src={"/images/p4.png"} alt="project image" width={400} height={400} className="object-contain rounded-lg shadow-2xl"/>
            </div>
            <div data-aos="fade-up" data-aos-anchor-replacement="top-center" data-aos-delay="400">
                <Image src={"/images/p5.png"} alt="project image" width={400} height={400} className="object-contain rounded-lg shadow-2xl"/>
            </div>
            <div data-aos="fade-up" data-aos-anchor-replacement="top-center" data-aos-delay="500">
                <Image src={"/images/p6.png"} alt="project image" width={400} height={400} className="object-contain rounded-lg shadow-2xl"/>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
