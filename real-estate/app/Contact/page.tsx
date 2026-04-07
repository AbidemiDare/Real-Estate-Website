"use client";
import React, { useState } from "react";
import { toast } from "react-toastify";

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event : React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.currentTarget);

    formData.append("access_key", "eeea3331-c061-448e-97a9-b2b9b64d96ec");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success("Form Submiited Successfully");
      event.currentTarget.reset();
    } else {
      console.log("Error", data);
      toast.error(data.message);
      setResult("");
    }
  };

  return (
    <section
      className="scroll-mt-20 md:scroll-mt-24 w-full py-16 bg-white"
      id="Contact"
    >
      {/* Heading */}
      <div className="mb-6 lg:mb-14">
        <h2 className="text-black text-center font-bold text-[28px]">
          Contact Us
        </h2>
        <div className="w-25 h-1.25 rounded-full bg-black mx-auto"></div>

        <p className="text-center text-gray-600 mt-4 max-w-lg mx-auto">
          Have questions, inquiries, or need support? Send us a message and our
          team will get back to you within 24 hours.
        </p>
      </div>

      {/* Contact Section */}
      <div className="w-full max-w-85 lg:max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-start justify-between gap-y-12 lg:gap-x-20">
        {/* Contact Details */}
        <div className="flex flex-col gap-y-10 w-full lg:w-[45%]">
          {/* Address */}
          <div className="flex flex-col gap-y-3">
            <div className="flex items-center gap-x-2">
              <svg
                className="text-black"
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <h3 className="text-black font-semibold text-lg">Address</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              12 Allen Avenue, Ikeja, Lagos State, Nigeria.
            </p>
          </div>

          {/* Email */}
          <div className="flex flex-col gap-y-3">
            <div className="flex items-center gap-x-2">
              <svg
                className="text-black"
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                <rect x="2" y="4" width="20" height="16" rx="2" />
              </svg>
              <h3 className="text-black font-semibold text-lg">Email</h3>
            </div>
            <p className="text-gray-700">support@yourbrand.com</p>
          </div>

          {/* Phone */}
          <div className="flex flex-col gap-y-3">
            <div className="flex items-center gap-x-2">
              <svg
                className="text-black"
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
              </svg>
              <h3 className="text-black font-semibold text-lg">Phone Number</h3>
            </div>
            <p className="text-gray-700">(+234) 901 765 5936</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="w-full lg:w-[50%] shadow-xl bg-[#2e2e2e]/5 px-6 lg:px-10 pt-8 rounded-xl pb-10">
          <h2 className="text-black font-bold text-[24px] text-center mb-6">
            Send a Message
          </h2>

          <form onSubmit={onSubmit} className="flex flex-col gap-y-5">
            {/* Name */}
            <div className="flex flex-col gap-y-2">
              <label className="text-black font-medium">Full Name</label>
              <input
                name="name"
                type="text"
                className="border border-black/80 rounded-lg pl-4 py-3 placeholder-gray-500 focus:ring-1 focus:ring-black focus:border-black text-black outline-none"
                placeholder="Enter your name..."
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-y-2">
              <label className="text-black font-medium">Email Address</label>
              <input
                type="email"
                name="email"
                className="border border-black/80 rounded-lg pl-4 py-3 placeholder-gray-500 focus:ring-1 focus:ring-black focus:border-black text-black outline-none"
                placeholder="Enter your email..."
              />
            </div>

            {/* Subject
            <div className="flex flex-col gap-y-2">
              <label className="text-black font-medium">Subject</label>
              <input
                type="text"
                name="Subject"
                className="border border-black rounded-lg pl-4 py-3 placeholder-gray-500 focus:ring-1 focus:ring-black focus:border-black outline-none text-black"
                placeholder="What's your message about?"
              />
            </div> */}

            {/* Message */}
            <div className="flex flex-col gap-y-2">
              <label className="text-black font-medium">Message</label>
              <textarea
                rows={4}
                name="Message"
                className="border border-black/80 rounded-lg p-4 placeholder-gray-500 focus:ring-1 focus:ring-black focus:border-black text-black outline-none"
                placeholder="Write your message..."
              ></textarea>
            </div>

            {/* Button */}
            <button
              className="w-full mt-4 max-w-55 mx-auto text-[16px] font-medium cursor-pointer bg-[#FFD700] rounded-lg text-black px-4 py-3 h-14 
              hover:bg-[#e6c200] transition-all duration-200"
            >
              {result ? result : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
