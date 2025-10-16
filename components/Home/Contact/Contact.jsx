"use client";

import React from "react";
import { SlEnvolopeLetter, SlLocationPin, SlPhone } from "react-icons/sl";
import { SlEnvolope } from "react-icons/sl";

const Contact = () => {
   
      const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "c41940e0-aafb-4079-828d-c15d7d3ece2c");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setTimeout(() => {
        setResult(null)
      },4000)
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };




  return (
    <div className="dark:bg-gray-900 py-16 transition-all duration-500">
      <div className="w-[80%] mx-auto">
        {/* heading */}
        <div className="text-center ">
          <h1 className="text-base md:text-xl lg:text-2xl font-bold text-blue-700 dark:text-pink-500 uppercase">
            Contact Us
          </h1>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-8 mt-2 lg:leading-12">
            Get In Touch With Our Experts
          </h1>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* description area */}
            <div className="space-y-6">
                <h1 className="text-2xl font-semibold">Send Us a Message <SlEnvolopeLetter className="h-6 w-6 text-blue-700 dark:text-pink-500 ml-4 inline-block"/></h1>
                <p className="text-gray-700 dark:text-gray-300">We would love to hear from you! Whether you have a question about our services, pricing, or anything else, our team is ready to answer all your questions. Fill out the form below and we will get back to you as soon as possible.</p>
                <p className="text-gray-700 dark:text-gray-300">Alternatively, you can reach us through the following contact details:</p>
                {/* contact details */}
                <div className="flex items-center space-x-4">
                    <SlEnvolope className="h-7 w-7 text-blue-700 dark:text-pink-500"/>
                    <p className="text-lg text-gray-700 dark:text-gray-300">Ghost@Yahoo.com</p>
                </div>
                <div className="flex items-center space-x-4">
                    <SlPhone className="h-7 w-7 text-blue-700 dark:text-pink-500"/>
                    <p className="text-lg text-gray-700 dark:text-gray-300">+255713986313</p>
                </div>
                <div className="flex items-center space-x-4">
                    <SlLocationPin className="h-7 w-7 text-blue-700 dark:text-pink-500"/>
                    <p className="text-lg text-gray-700 leading-6 dark:text-gray-300">Ilala<br />Dar-es-salaam,Tanzania</p>
                </div>
            </div>
            {/* form area */}
            <form data-aos="zoom-in" data-aos-anchor-replacement="top-center" data-aos-delay="200" onSubmit={onSubmit}>
                <label htmlFor="name" className="block mt-3">Your name</label>
                <input required type="text" name="name" placeholder="Enter your name" className="mt-1 w-full outline-none border-none rounded p-3 text-sm bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-100  transition-all duration-300"/>
                <label htmlFor="phone" className="block mt-3">Phone number</label>
                <input required type="number" name="phone" placeholder="Enter your phone number" className="mt-1 w-full outline-none border-none rounded p-3 text-sm bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-100  transition-all duration-300"/>
                <label htmlFor="email" className="block mt-3">Your email</label>
                <input required type="email" name="email" placeholder="Enter your email address" className="mt-1 w-full outline-none border-none rounded p-3 text-sm bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-100  transition-all duration-300"/>
                <label htmlFor="message" className="block mt-3">Your message</label>
                <textarea required name="message" rows={4} placeholder="Type your message here" className="mt-1 w-full outline-none border-none rounded p-3 text-sm bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-100  transition-all duration-300"></textarea>
                <button type="submit" className="mt-6 px-6 py-2 bg-blue-800 hover:bg-blue-900 text-white rounded-4xl shadow-2xl transform active:scale-[1.1] transition-all duration-300">Send 
                <SlEnvolope className="inline-block ml-3 h-5 w-5"/>
                </button>
                <p className="mt-6 text-sm text-green-600 dark:text-green-400">{result}</p>
            </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
