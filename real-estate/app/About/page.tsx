 "use client";

import Image from "next/image";
import React from "react";

const About = () => {
  return (
    <section>
      <div
        id="About"
        className="scroll-mt-20 md:scroll-mt-24 w-full bg-white py-12 px-4"
      >
        <div className="mb-6 lg:mb-10">
          <h2 className="text-black text-center font-bold text-[24px]">
            About the CEO
          </h2>
          <div className="w-25 h-1.25 rounded-full bg-black mx-auto"></div>
        </div>

        
        {/* Desktop Image */}
          {/* CEO Image */}
          <div className="lg:hidden mt-10 flex justify-center lg:justify-end">
                       <Image
              src="/ceo.jpg"
              alt="ceo image"
              width={360}
              height={400}
              className="object-top object-cover rounded-lg"
            />
          </div>

        <div className="w-full lg:flex items-start justify-between lg:gap-x-12 lg:max-w-5xl mx-auto">
          <div className="mt-8 lg:mt-0">
            <p className="text-black/80 leading-8 lg:leading-8 text-[16px] lg:text-[14px] lg:max-w-125">
              Rapha Homes & Properties was built on a vision of excellence,
              trust, and a deep commitment to making real estate accessible for
              everyone. At the forefront of this vision is our founder and CEO,{" "}
              <span className="font-semibold">Ibeh Paul</span> — a dedicated
              real estate professional with a passion for helping people make
              confident and rewarding property decisions.
              <br />
              With years of hands-on experience in property consultancy, sales,
              and investment advisory, Paul has earned a reputation for
              integrity, transparency, and outstanding client service. His
              leadership style is built on innovation and a deep understanding
              of market trends, allowing Rapha Homes & Properties to deliver
              reliable solutions for families, individuals, and investors.
              <br />
              Under his guidance, Rapha Homes has grown into a brand known for
              professionalism, customer loyalty, and long-term value creation.
              Whether you are buying your dream home, renting comfortably, or
              investing wisely, Paul ensures every client receives a seamless
              and personalized experience.
              <br />
              <span className="italic font-medium">
                “At Rapha Homes, we don’t just deliver properties — we create
                lasting value, build trust, and turn your goals into reality.”
              </span>
            </p>

            <button className="bg-[#FFD700] my-2 rounded-lg text-black py-2.5 px-4 font-semibold capitalize lg:py-4 lg:px-8">
              Learn more about the CEO
            </button>
          </div>

{/* Desktop Image */}
          {/* CEO Image */}
          <div className="hidden lg:block">
            <Image
              src="/ceo.jpg"
              alt="ceo image"
              width={360}
              height={400}
              className="object-top object-cover rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
