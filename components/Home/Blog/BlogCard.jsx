import Image from "next/image";
import React from "react";
import { BiUser } from "react-icons/bi";

const BlogCard = ({ image, title ,description }) => {
  return (
    <div>
      <div>
        {/* blog image */}
        <Image
          src={image}
          alt="blog image"
          width={400}
          height={400}
          className="object-contain rounded-lg shadow-2xl"
        />
        {/* blog box */}
        <div className="w-[90%] mx-auto bg-gray-300 dark:bg-green-700 p-6 mt-[-3rem] z-10 relative rounded-lg shadow-lg">
            <div className="flex items-center space-x-2">
                <BiUser className="w-5 h-5 text-blue-700 dark:text-pink-500"/>
                <p className="text-sm text-gray-700 dark:text-gray-300">Admin</p>
            </div>
            {/* divider */}
            <div className="w-full h-[1px] bg-gray-400 dark:bg-gray-600 my-4 "></div>
            <h1 className="text-lg font-semibold">{title}</h1>
            <p className="text-sm mt-2 text-gray-700 dark:text-gray-300">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
