import React from "react";
import Image from "next/image";
import { FaXTwitter } from "react-icons/fa6";
import Link from "next/link";

const Footer = () => {
  return (
    <>
      <div className="bg-black text-white max-w-full">
        {/* MAIN FOOTER CONTENT */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16 px-6">
          {/* Logo + Description */}
          <div>
            <Image
              src="/rapha.jpg"
              alt="rapha logo"
              width={360}
              height={120}
              className="w-full max-w-40 h-auto mb-4"
            />

            <p className="text-gray-400 text-sm leading-relaxed">
              Rapha Homes is committed to delivering luxury living, excellent
              craftsmanship, and premium home solutions tailored to your
              lifestyle. Your comfort is our priority.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>

            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#Home" className="hover:text-[#FFD700]">
                  Home
                </a>
              </li>
              <li>
                <a href="#About" className="hover:text-[#FFD700]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#properties" className="hover:text-[#FFD700]">
                  Our properties
                </a>
              </li>
              <li>
                <a href="#Agents" className="hover:text-[#FFD700]">
                  Agents
                </a>
              </li>
              <li>
                <a href="#Contact" className="hover:text-[#FFD700]">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Customer Support</h3>

            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-[#FFD700]">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFD700]">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFD700]">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFD700]">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFD700]">
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter + Social Icons */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-3">
              Subscribe to our newsletter to get the latest updates, offers, and
              housing information.
            </p>

            <input
              type="text"
              placeholder="Enter your email..."
              className="border text-white placeholder:text-gray-300 pl-4 rounded-lg border-white py-3 bg-transparent w-full"
            />

            <button className="w-full mt-3 font-medium text-[16px] bg-[#FFD700] rounded-lg text-black px-4 py-2 h-12">
              Subscribe
            </button>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-6">
              {/* Twitter */}
              <Link href="https://instagram.com/raphahomesandproperties" target="_blank" rel="noopener noreferrer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="hover:text-[#FFD700] cursor-pointer"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <circle cx="17.5" cy="6.5" r="1" />
              </svg>
                </Link>

{/* Twitter */}
              <Link href="https://x.com/rapha_homes" target="_blank" rel="noopener noreferrer">
              <FaXTwitter  className="hover:text-[#FFD700] cursor-pointer"/>
              </Link>

              {/* LinkedIn */}
              <Link href="https://linkedin.com/company/rapha-homes" target="_blank" rel="noopener noreferrer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="hover:text-[#FFD700] cursor-pointer"
                >
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              </svg>
                </Link>
                {/* End of social icons */}

            </div>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <hr className="border-white/20" />

        <div className="py-6 text-center text-sm text-gray-400">
          <p>
            &copy; Rapha Homes {new Date().getFullYear()}. All rights reserved.
          </p>
        </div>
      </div>
    </>
  );
};

export default Footer;
