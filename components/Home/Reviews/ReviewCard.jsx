import Image from "next/image";
import React from "react";
import { FaStar } from "react-icons/fa6";

const ReviewCard = ({ title, userName, userImage, role, reviewText }) => {
  return (
    <div className="bg-gray-200 rounded-xl shadow-lg  p-6 dark:bg-gray-800 min-h-[250px]">
      <h1 className="text-xl font-semibold">{title}</h1>
      <div className="flex items-center mt-2">
        <FaStar className="text-yellow-500 w-5 h-5" />
        <FaStar className="text-yellow-500 w-5 h-5" />
        <FaStar className="text-yellow-500 w-5 h-5" />
        <FaStar className="text-yellow-500 w-5 h-5" />
        <FaStar className="text-yellow-500 w-5 h-5" />
      </div>
      <p className="text-sm md:text-[16px]  text-gray-700 mt-6 dark:text-gray-300 ">
        {reviewText}
      </p>
      <div className="h-[1px] w-full bg-gray-300 dark:bg-gray-700 mt-6  "></div>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Image
            src={userImage}
            alt="user image"
            width={50}
            height={50}
            className="w-12 h-12 object-cover rounded-full mt-4"
          />
          <div className="mt-4">
            <h1 className="text-base font-semibold">{userName}</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">{role}</p>
          </div>
        </div>
        <div className="hidden sm:block">
            <Image src={"/images/c4.png"} alt="quote" width={60} height={60} className="object-contain mt-4"/>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
