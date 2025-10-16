import React from "react";
import { FaYoutube } from "react-icons/fa";
import { FaFacebook, FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp } from "react-icons/fa6";
import { GrTechnology } from "react-icons/gr";

const Footer = () => {
  return (
    <div className="bg-blue-800 pt-6 transition-all duration-500">
      <div className="w-[80%] mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 pb-10">
        {/* first part */}
        <div>
          <div className="flex items-center space-x-2 cursor-pointer">
            <div className="flex items-center justify-center w-10 h-10 flex-col bg-pink-500 rounded-full">
              <GrTechnology className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl  md:text-2xl text-white font-semibold">
              Ghost
            </h1>
          </div>
            {/* little description about company */}
          <p className="text-sm text-gray-200 mt-4">
            Leading the way in innovative software solutions, we empower businesses to thrive in the digital age.
          </p>
          {/* social links */}
          <div className="flex items-center space-x-2 mt-6 flex-wrap gap-2">
            <div className="flex items-center justify-center flex-col w-8 h-8 bg-blue-600 text-white
            rounded-full cursor-pointer transform active:scale-[1.1] transition-all duration-300 shadow-lg">
                <FaFacebookF/>
            </div>
            <div className="flex items-center justify-center flex-col w-8 h-8 bg-pink-600 text-white
            rounded-full cursor-pointer transform active:scale-[1.1] transition-all duration-300 shadow-lg">
                <FaInstagram/>
            </div>
            <div className="flex items-center justify-center flex-col w-8 h-8 bg-sky-400 text-white
            rounded-full cursor-pointer transform active:scale-[1.1] transition-all duration-300 shadow-lg">
                <FaTwitter/>
            </div>
            <div className="flex items-center justify-center flex-col w-8 h-8 bg-red-600 text-white
            rounded-full cursor-pointer transform active:scale-[1.1] transition-all duration-300 shadow-lg">
                <FaYoutube/>
            </div>
            {/* whatsapp */}
            <div className="flex items-center justify-center flex-col w-8 h-8 bg-green-500 text-white
            rounded-full cursor-pointer transform active:scale-[1.1] transition-all duration-300 shadow-lg">
                <FaWhatsapp/>
            </div>
          </div>
        </div>

        {/* second part */}
        <div>
            <h1 className="text-white font-semibold text-lg mb-4">Company</h1>
            <ul className="space-y-4 text-gray-300">
                <li className="hover:text-pink-500 transition-all duration-300 cursor-pointer">About Us</li>
                <li className="hover:text-pink-500 transition-all duration-300 cursor-pointer">Blog</li>
                <li className="hover:text-pink-500 transition-all duration-300 cursor-pointer">Careers</li>
                <li className="hover:text-pink-500 transition-all duration-300 cursor-pointer">Contact Us</li>
                <li className="hover:text-pink-500 transition-all duration-300 cursor-pointer">Press</li>
            </ul>
        </div>

        {/* third part */}
        <div>
            <h1 className="text-white font-semibold text-lg mb-4">Support</h1>
            <ul className="space-y-4 text-gray-300">
                <li className="hover:text-pink-500 transition-all duration-300 cursor-pointer">Help Center</li>
                <li className="hover:text-pink-500 transition-all duration-300 cursor-pointer">Terms of Service</li>
                <li className="hover:text-pink-500 transition-all duration-300 cursor-pointer">Legal</li>
                <li className="hover:text-pink-500 transition-all duration-300 cursor-pointer">Privacy Policy</li>
                <li className="hover:text-pink-500 transition-all duration-300 cursor-pointer">Status</li>
            </ul>
        </div>

        {/* fourth part */}
        <div>
            <h1 className="text-white font-semibold text-lg mb-4">Get in Touch</h1>
            <ul className="space-y-4 text-gray-300">
                <li className="hover:text-pink-500 transition-all duration-300 cursor-pointer">Contact</li>
                <li className="hover:text-pink-500 transition-all duration-300 cursor-pointer">Support</li>
                <li className="hover:text-pink-500 transition-all duration-300 cursor-pointer">Destinations</li>
                <li className="hover:text-pink-500 transition-all duration-300 cursor-pointer">Sponsorships</li>
            </ul>
        </div>
      </div>
      {/* divider */}
        <div className="w-[80%] mx-auto border-t border-gray-300"></div>
        <p className="text-center text-gray-300 text-sm py-6">© 2025 Ghost. All rights reserved.</p>
    </div>
  );
};

export default Footer;
