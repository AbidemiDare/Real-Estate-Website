'use client';

import {
  FaAddressBook,
  FaEnvelope,
  FaPhone,
} from 'react-icons/fa6';
import { toast } from 'react-toastify';
import { useState } from 'react';

const contactInfo = [
  {
    id: 1,
    title: 'Address',
    icon: <FaAddressBook />,
    value: '12, Allen Avenue, Ikeja, Lagos.',
  },
  {
    id: 2,
    title: 'Email',
    icon: <FaEnvelope />,
    value: 'raphahomesandproperties@gmail.com',
  },
  {
    id: 3,
    title: 'Phone',
    icon: <FaPhone />,
    value: '(+234) 9017655936',
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e : React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e : React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { name, email, message } = formData;

    // Validation
    if (!name || !email || !message) {
      toast.error('Please fill in all fields.');
      return;
    }

    // Simulate successful submission
    toast.success('Message sent successfully!');

    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="scroll-mt-20 md:scroll-mt-24 bg-[#ffffff]/95 py-16 px-4" id="Contact">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-black">Contact Us</h2>
          <div className="w-24 h-1 bg-[#000000] rounded-full mx-auto mt-3"></div>
          <p className="text-gray-600 mt-4 max-w-xl mx-auto text-sm md:text-base">
            Have questions about properties or services? Reach out to us and
            we&apos;ll get back to you as soon as possible.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Contact Details */}
          <div className="space-y-8">
            {contactInfo.map((item) => (
              <div key={item.id} className="flex items-start gap-4">
                <div className="bg-[#FFD700]/15 text-[#000000] p-4 rounded-xl text-lg">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-black">{item.title}</h3>
                  <p className="text-gray-600 mt-1 break-all text-sm md:text-base leading-relaxed">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="bg-gray-100 rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-semibold text-black text-center mb-8">
              Get In Touch
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-black mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full border text-black border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]/30 transition"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-black mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="raphahomes@gmail.com"
                  className="w-full border text-black border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]/30 transition"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-black mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  className="w-full border text-black border-gray-300 rounded-lg px-4 py-3 outline-none resize-none focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]/30 transition"
                ></textarea>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-[#FFD700] hover:bg-[#FFD700]/90 text-black font-medium py-3 rounded-lg transition duration-300 hover:scale-[1.02] cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

// 'use client';

// import {
//   FaAddressBook,
//   FaEnvelope,
//   FaPhone,
// } from 'react-icons/fa6';

// const contactInfo = [
//   {
//     id: 1,
//     title: 'Address',
//     icon: <FaAddressBook />,
//     value: '12, Allen Avenue, Ikeja, Lagos.',
//   },
//   {
//     id: 2,
//     title: 'Email',
//     icon: <FaEnvelope />,
//     value: 'raphahomesandproperties@gmail.com',
//   },
//   {
//     id: 3,
//     title: 'Phone',
//     icon: <FaPhone />,
//     value: '(+234) 9017655936',
//   },
// ];

// const Contact = () => {
//   return (
//     <section className="scroll-mt-20 md:scroll-mt-24 bg-[#ffffff]/95 py-16 px-4"
//       id="properties">
//       <div className="max-w-6xl mx-auto">
//         {/* Heading */}
//         <div className="text-center mb-16">
//           <h2 className="text-3xl font-bold text-black">
//             Contact Us
//           </h2>

//           <div className="w-24 h-1 bg-[#000000] rounded-full mx-auto mt-3"></div>

//           <p className="text-gray-600 mt-4 max-w-xl mx-auto text-sm md:text-base">
//             Have questions about properties or services? Reach out
//             to us and we’ll get back to you as soon as possible.
//           </p>
//         </div>

//         {/* Main Content */}
//         <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
//           {/* Contact Details */}
//           <div className="space-y-8">
//             {contactInfo.map((item) => (
//               <div
//                 key={item.id}
//                 className="flex items-start gap-4"
//               >
//                 <div className="bg-[#FFD700]/15 text-[#000000] p-4 rounded-xl text-lg">
//                   {item.icon}
//                 </div>

//                 <div>
//                   <h3 className="text-lg font-semibold text-black">
//                     {item.title}
//                   </h3>

//                   <p className="text-gray-600 mt-1 break-all text-sm md:text-base leading-relaxed">
//                     {item.value}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Contact Form */}
//           <div className="bg-gray-100 rounded-2xl p-8 shadow-sm">
//             <h3 className="text-2xl font-semibold text-black text-center mb-8">
//               Get In Touch
//             </h3>

//             <form className="space-y-5">
//               {/* Name */}
//               <div>
//                 <label
//                   htmlFor="name"
//                   className="block text-sm font-medium text-black mb-2"
//                 >
//                   Full Name
//                 </label>

//                 <input
//                   type="text"
//                   id="name"
//                   name="name"
//                   placeholder="John Doe"
//                   className="w-full border text-black border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]/30 transition"
//                 />
//               </div>

//               {/* Email */}
//               <div>
//                 <label
//                   htmlFor="email"
//                   className="block text-sm font-medium text-black mb-2"
//                 >
//                   Email Address
//                 </label>

//                 <input
//                   type="email"
//                   id="email"
//                   name="email"
//                   placeholder="raphahomes@gmail.com"
//                   className="w-full border text-black border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]/30 transition"
//                 />
//               </div>

//               {/* Message */}
//               <div>
//                 <label
//                   htmlFor="message"
//                   className="block text-sm font-medium text-black mb-2"
//                 >
//                   Message
//                 </label>

//                 <textarea
//                   id="message"
//                   name="message"
//                   rows={5}
//                   placeholder="Write your message..."
//                   className="w-full border text-black border-gray-300 rounded-lg px-4 py-3 outline-none resize-none focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]/30 transition"
//                 ></textarea>
//               </div>

//               {/* Button */}
//               <button
//                 type="submit"
//                 className="w-full bg-[#FFD700] hover:bg-[#FFD700]/90 text-black font-medium py-3 rounded-lg transition duration-300 hover:scale-[1.02] cursor-pointer"
//               >
//                 Send Message
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;

// // 'use client';

// // import { FaAddressBook, FaEnvelope, FaPhone } from "react-icons/fa6";

// // const Contact = () => {
// // return (
// //     <section className="py-16">
// //         <div className="mb-16">
// //             <h2 className="text-black text-center font-bold text-[28px]">
// //             Contact
// //         </h2>
// //             <div className="w-30 h-1.25 rounded-full bg-black mx-auto"></div>
// //         </div>

// //         <div className="w-full lg:flex items-start justify-between lg:gap-x-12 lg:max-w-5xl mx-auto">
// //            {/* Information details */}
// //             <div className="flex flex-col gap-y-6">
// //                    {/* Address */}
// //                 <div className="text-black flex flex-col gap-y-1">  
// //                 <div className="flex items-center gap-x-4">
// //                 <span ><FaAddressBook/></span>
// //                 <h3 className="font-semibold text-[16px]">Address</h3>
// //                     </div>
// //                 <p className="text-[14px] font-normal">12, Allen Avenue, Ikeja, Lagos.</p>
// //                 </div>

// //             {/* Email */}
// //             <div className="text-black flex flex-col gap-y-1">
// //                     <div className="flex items-center gap-x-4">
// //                 <span><FaEnvelope/></span>
// //                 <h3 className="font-semibold text-[16px]">Email</h3>
// //                     </div>
// //                 <p>raphahomesandproperties@gmail.com</p>
// //                 </div>

// //             {/* Phone Number */}
// //             <div className="text-black flex flex-col gap-y-1">
// //                 <div className="flex items-center gap-x-4">
// //                 <span><FaPhone/></span>
// //                 <h3 className="font-semibold text-[16px]">Phone</h3>
// //                 </div>
// //                 <p> <span>(+234)</span> 9017655936</p>
// //                 </div>
// //             </div>

// //             {/* Contact information */}
// //             <div className="text-black bg-gray-300/50 px-14 pt-6 pb-10 rounded-md w-80 mx-auto lg:w-100 lg:mx-0">
// //                 <div>
// //                     <h2 className="text-[20px] font-semibold text-center mb-6">Get In Touch</h2>
// //                 </div>

// //                 {/* input information */}
// //                 <form action="" className="flex flex-col gap-y-4">
// //                     {/* Name */}
// //                     <div className="flex flex-col gap-y-1">
// //                         <label htmlFor="name">Name:</label>
// //                         <input type="text" name="name" className="pl-2 border py-2 border-black rounded-md placeholder::text-[12px]" placeholder="John Doe" value=""/>
// //                     </div>

// //                     {/* Email */}
// //                     <div className="flex flex-col gap-y-1">
// //                         <label htmlFor="email">Email:</label>
// //                         <input type="email" name="email" className="pl-2 border py-2 border-black rounded-md placeholder::text-[12px]" placeholder="raphahomes@gmail.com" value=""/>
// //                     </div>

// //                     {/* Message */}
// //                     <div className="flex flex-col gap-y-1">
// //                         <label htmlFor="message">Message:</label>
// //                         <textarea name="message" id="message" className="pl-2 border py-2 border-black rounded-md placeholder::text-[12px]" placeholder="Write a message..." value=""></textarea>
// //                     </div>

// //                     <button type="submit" className="bg-[#FFD700] mt-4 hover:bg-[#FFD700]/90 cursor-pointer text-[#000000] px-3 rounded-md py-2.5 hover:scale-105 transition duration-300 ease-in-out">Submit</button>
// //                 </form>
// //                 {/* end of form details */}
// //             </div>
// //             {/* End of contact information */}
// //         </div>
// //     </section>
// // )
// // }

// // export default Contact;