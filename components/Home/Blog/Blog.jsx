import React from "react";
import BlogCard from "./BlogCard";

const Blog = () => {
  return (
    <div className="dark:bg-gray-900 py-16 transition-all duration-500">
      <div className="w-[80%] mx-auto ">
        {/* heading */}
        <div className="text-center ">
          <h1 className="text-base md:text-xl lg:text-2xl font-bold text-blue-700 dark:text-pink-500 uppercase">
            Blogs
          </h1>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-8 mt-2 lg:leading-12">
            Latest News & Articles
          </h1>
        </div>
        {/* blog cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div data-aos="fade-right">
            <BlogCard
              image="/images/b1.png"
              title="The Future Of Software Development: Trends To Watch In 2025"
              description="Software development is a rapidly evolving field, with new technologies and methodologies emerging all the time. As we look ahead to 2025, there are several key trends that are likely to shape the future of software development."
            />
          </div>
          <div data-aos="fade-right" data-aos-delay="200">
            <BlogCard
              image="/images/b2.png"
              title="Guide To Choosing The Best Software Development Company"
              description="Choosing the right software development company is crucial for the success of your project. With so many options available, it can be overwhelming to make a decision. Here are some key factors to consider when selecting a software development partner."
            />
          </div>
          <div data-aos="fade-right" data-aos-delay="300">
            <BlogCard
              image="/images/b3.png"
              title="How To Improve Your Business Efficiency With Technology"
            description="In today's fast-paced business environment, leveraging technology is essential for improving efficiency and staying competitive. Here are some strategies to help you harness the power of technology to streamline your operations and boost productivity."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
