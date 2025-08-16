"use client";

import React, { useEffect } from "react";
import { useTheme } from "../../content/ThemeContext";
import AOS from "aos";
import "aos/dist/aos.css";

const WhatMakeUs: React.FC = () => {
  const { isDarkMode } = useTheme();

  useEffect(() => {
    AOS.init({
      once: true,
    });
  }, []);

  return (
    <div
      className={`overflow-hidden ${
        isDarkMode ? "bg-black backdrop-blur-md" : "bg-blue-50"
      }`}
    >
      <div
        className="overflow-hidden "
        data-aos="fade-up"
        data-aos-duration="1200"
      >
        <div className="max-w-7xl mx-auto px-6 py-[3rem] pb-[0.6rem] flex flex-col justify-center items-center overflow-hidden">
          <h1 className="dm-serif-display text-center text-blue-500 lg:text-[3.1rem] md:text-[2.2rem] text-[1.5rem] lg:leading-[2.8rem] md:leading-[1.8rem] leading-[1.4rem]">
            What Makes Us <br />
            <span
              className={`cormorant-garamond  ${
                isDarkMode ? "text-white  backdrop-blur-md " : "text-blue-500"
              }`}
            >
              Stand Out ?
            </span>
          </h1>
        </div>

        <div className="max-w-[75rem] mx-auto lg:mt-[3rem] lg:mb-[3rem] md:mt-[2rem] md:mb-[3rem] mt-[2rem] mb-[3rem]  flex lg:flex-nowrap flex-wrap lg:justify-between justify-center lg:px-[4rem] md:px-[4rem] px-0 text-gray-900 gap-5">
          <div className="overflow-hidden rounded-xl cursor-pointer">
            <div
              className={`flex flex-col hover:scale-105 justify-center items-center rounded-xl lg:h-[10rem] md:h-[10rem] h-[8rem] lg:w-[14rem] md:w-[14rem] w-[8rem] px-1.5 gap-y-3 ${
                isDarkMode ? "bg-white backdrop-blur-md border" : "bg-white"
              }`}
            >
              <img
                className="lg:w-[3rem] md:w-[3.5rem] w-[2.5rem] lg:h-[3rem] md:h-[3.5rem] h-[2.5rem]"
                src="/images/trusted.png"
                alt=""
              />
              <p className="text-center font-semibold lg:text-[0.9rem] md:text-[0.8rem] text-[0.7rem] lg:leading-[1rem] md:leading-[0.9rem] leading-[0.8rem]">
                Trusted by <br /> Investors
              </p>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl cursor-pointer">
            <div
              className={`flex flex-col hover:scale-105 justify-center items-center rounded-xl lg:h-[10rem] md:h-[10rem] h-[8rem] lg:w-[14rem] md:w-[14rem] w-[8rem] px-1.5 gap-y-3 ${
                isDarkMode ? "bg-white backdrop-blur-md border" : "bg-white"
              }`}
            >
              <img
                className="lg:w-[3rem] md:w-[3.5rem] w-[2.5rem] lg:h-[3rem] md:h-[3.5rem] h-[2.5rem]"
                src="/images/transparency.png"
                alt=""
              />
              <p className="text-center font-semibold lg:text-[0.9rem] md:text-[0.8rem] text-[0.7rem] lg:leading-[1rem] md:leading-[0.9rem] leading-[0.8rem]">
                Transparency & <br /> Integrity
              </p>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl cursor-pointer">
            <div
              className={`flex flex-col hover:scale-105 justify-center items-center rounded-xl lg:h-[10rem] md:h-[10rem] h-[8rem] lg:w-[14rem] md:w-[14rem] w-[8rem] px-1.5 gap-y-3 ${
                isDarkMode ? "bg-white backdrop-blur-md border" : "bg-white"
              }`}
            >
              <img
                className="lg:w-[3rem] md:w-[3.5rem] w-[2.5rem] lg:h-[3rem] md:h-[3.5rem] h-[2.5rem]"
                src="/images/experts.png"
                alt=""
              />
              <p className="text-center font-semibold lg:text-[0.9rem] md:text-[0.8rem] text-[0.7rem] lg:leading-[1rem] md:leading-[0.9rem] leading-[0.8rem]">
                Expert Market <br /> Insights
              </p>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl cursor-pointer">
            <div
              className={`flex flex-col hover:scale-105 justify-center items-center rounded-xl lg:h-[10rem] md:h-[10rem] h-[8rem] lg:w-[14rem] md:w-[14rem] w-[8rem] px-1.5 gap-y-3 ${
                isDarkMode ? "bg-white backdrop-blur-md border" : "bg-white"
              }`}
            >
              <img
                className="lg:w-[3rem] md:w-[3.5rem] w-[2.5rem] lg:h-[3rem] md:h-[3.5rem] h-[2.5rem]"
                src="/images/returns.png"
                alt=""
              />
              <p className="text-center font-semibold lg:text-[0.9rem] md:text-[0.8rem] text-[0.7rem] lg:leading-[1rem] md:leading-[0.9rem] leading-[0.8rem]">
                Maximized <br /> Returns
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatMakeUs;