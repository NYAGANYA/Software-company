"use client";

import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import ReviewCard from "./ReviewCard";

const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 2,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 2,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 1,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
  },
};

const Reviews = () => {
  return (
    <div className="dark:bg-gray-900 py-16 transition-all duration-500">
      <div>
        {/* heading */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center w-[80%] mx-auto">
          <div>
            <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-blue-700 dark:text-pink-500">
              TESTIMONIALS
            </h1>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-1">
              What Our Clients Say About Us
            </h1>
          </div>
          <div className="lg:ml-auto hidden lg:block">
            <button className="px-5 py-2 text-white cursor-pointer transform active:scale-[1.1] rounded shadow-lg bg-blue-800 hover:bg-blue-900 transition-all duration-300 ">
              All Reviews
              <FaArrowRightLong className="inline-block ml-2 " />
            </button>
          </div>
        </div>
        {/* review cards */}
        <div className="mt-16 w-[90%] md:w-[80%] mx-auto">
          <Carousel
            swipeable={true}
            draggable={false}
            showDots={false}
            responsive={responsive}
            infinite={true}
            autoPlay={true}
            autoPlaySpeed={4000}
            keyBoardControl={true}
          >
           <div className="mx-2 mb-1">
             <ReviewCard
              title="Great Work!"
              userName="Jane Doe"
              userImage="/images/c1.png"
              role="UI/UX Designer"
              reviewText="Great service, very good support, and the team is very understanding. I would recommend them to anyone looking for software development services."
            />
           </div>
           <div className="mx-2 mb-1">
             <ReviewCard
              title="Creative Work!"
              userName="Sara John"
              userImage="/images/c2.png"
              role="Frontend Developer"
              reviewText="I had a fantastic experience working with this software development team. They were professional, efficient, and delivered high-quality work on time."
            />
           </div>
            <div className="mx-2 mb-1">
                <ReviewCard
              title="Excellent Work!"
              userName="David Warner"
              userImage="/images/c3.png"
              role="Backend Developer"
              reviewText="The team was very communicative and kept me updated throughout the development process. They were also very flexible and accommodating to my needs."
            />
            </div>
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
