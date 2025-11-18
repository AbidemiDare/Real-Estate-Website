import React from "react";
import Image from "next/image";

const Footer = () => {
  return (
    <>
      <div className="w-full bg-black text-white">
        {/* MAIN FOOTER CONTENT */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16 px-6">
          {/* Logo + Description */}
          <div>
            <Image
              src="/rapha.jpg"
              alt="rapha logo"
              width={120}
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
                <a href="#" className="hover:text-[#FFD700]">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFD700]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFD700]">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFD700]">
                  Properties
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFD700]">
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
              {/* Instagram */}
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

              {/* Twitter */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="hover:text-[#FFD700] cursor-pointer"
              >
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>

              {/* LinkedIn */}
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

// import React from "react";
// import Image from "next/image";

// const Footer = () => {
//   return (
//     <>
//       <div className="w-full">
//         <div className="w-full lg:flex items-center mx-auto justify-between bg-black py-12 px-4">
//           <div>
//             {" "}
//             <Image
//               src="/rapha.jpg"
//               alt="rapha logo"
//               width={120}
//               height={120}
//               className="w-full max-w-40 h-auto"
//             />
//           </div>

//           <div className="w-full max-w-[320px] flex flex-col justify-start gap-y-2 mb-8">
//             <h4 className="text-[16px] font-medium">
//               SUBSCRIBE TO OUR NEWSLETTER
//             </h4>
//             <input
//               type="text"
//               placeholder="Enter your email..."
//               className="border text-white pl-4 rounded-lg border-white py-3"
//             />
//             <button className="w-full mt-1 max-w-[360px] lg:max-w-[220px] grid place-items-center mx-auto font-medium text-[16px] bg-[#FFD700] rounded-lg text-black px-4 py-2 h-14">
//               Subscribe
//             </button>
//           </div>

//           <div>
//             <h4 className="text-[16px] mb-2 font-medium">Follow</h4>
//             <div className="flex items-center gap-x-4">
//               {/* instagram */}
//               <div>
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   width="24"
//                   height="24"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   stroke-width="2"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                   className="lucide lucide-instagram-icon lucide-instagram"
//                 >
//                   <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
//                   <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
//                   <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
//                 </svg>
//               </div>

//               {/* twitter */}
//               <div>
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   width="24"
//                   height="24"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   stroke-width="2"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                   className="lucide lucide-twitter-icon lucide-twitter"
//                 >
//                   <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
//                 </svg>
//               </div>

//               {/* linkedin */}
//               <div>
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   width="24"
//                   height="24"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   stroke-width="2"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                   className="lucide lucide-linkedin-icon lucide-linkedin"
//                 >
//                   <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
//                   <rect width="4" height="12" x="2" y="9" />
//                   <circle cx="4" cy="4" r="2" />
//                 </svg>
//               </div>
//               {/* end */}
//             </div>
//           </div>
//         </div>

//         <hr className="bg-white/50" />
//         <div className="w-full mx-auto py-10">
//           <p className="text-center font-medium">
//             &copy; Rapha Homes 2025. All rights reserved
//           </p>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Footer;
