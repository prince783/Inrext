"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "../../content/ThemeContext";
import AOS from "aos";
import "aos/dist/aos.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// TypeScript type for testimonial (optional for future extension)
type TestimonialItem = {
  name: string;
  feedback: string;
};

const testimonials: TestimonialItem[] = [
  {
    name: "Rishi Agrawal",
    feedback:
      "Inrext provided clear guidance, helping me invest in a successful commercial property. Transparent and reliable service!",
  },
  {
    name: "Manoj Sukla",
    feedback:
      "Inrext's team was patient and professional, guiding me step-by-step through real estate investing. Perfect start to my journey",
  },
  {
    name: "Rajveer Singh",
    feedback:
      "Inrext's targeted campaigns delivered high-quality leads, helping us hit our sales goal faster than expected. Highly effective strategy and execution",
  },
  {
    name: "Pyush Sharma",
    feedback:
      "Inrext excels in real estate with deep market knowledge, legal expertise, and proactive, client-focused service. Top-tier professionals.",
  },
];

// SSR-safe responsive styles
function responsiveStyles(breakpoints: any) {
  if (typeof window === "undefined") return breakpoints.desktop;
  const windowWidth = window.innerWidth;
  if (windowWidth < 768) {
    return breakpoints.mobile;
  } else if (windowWidth >= 768 && windowWidth < 1024) {
    return breakpoints.tablet;
  } else if (windowWidth >= 1024 && windowWidth < 1280) {
    return breakpoints.laptop;
  } else {
    return breakpoints.desktop;
  }
}

// Next Arrow component
function NextArrow(props: any) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "block",
        position: "absolute",
        ...responsiveStyles({
          mobile: {
            marginTop: "5rem",
            right: "0.2rem",
          },
          tablet: {
            marginTop: "5rem",
            right: "2.4rem",
          },
          laptop: {
            marginTop: "-8.4rem",
            right: "1.9rem",
          },
          desktop: {
            marginTop: "5.8rem",
            right: "2rem",
          },
        }),
        zIndex: 1,
      }}
      onClick={onClick}
    />
  );
}

// Prev Arrow component
function PrevArrow(props: any) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "block",
        position: "absolute",
        ...responsiveStyles({
          mobile: {
            marginTop: "5rem",
            left: "15.8rem",
          },
          tablet: {
            marginTop: "5rem",
            left: "38.7rem",
          },
          laptop: {
            marginTop: "-8.4rem",
            left: "47.9rem",
          },
          desktop: {
            marginTop: "5.8rem",
            left: "71.2rem",
          },
        }),
        zIndex: 1,
      }}
      onClick={onClick}
    />
  );
}

const Testimonial: React.FC = () => {
  const { isDarkMode } = useTheme();
  const [activeSlide, setActiveSlide] = useState<number>(0);

  useEffect(() => {
    AOS.init({
      once: true,
    });
  }, []);

  const handleBeforeChange = (_current: number, next: number) => {
    setActiveSlide(next);
  };

  const settings = {
    dots: false,
    arrows: true,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    speed: 500,
    autoplaySpeed: 2000,
    cssEase: "linear",
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    beforeChange: handleBeforeChange,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div
      className={`overflow-hidden ${
        isDarkMode ? "bg-black backdrop-blur-md" : "bg-blue-50"
      }`}
    >
      <div
        className="overflow-hidden"
        data-aos="fade-up"
        data-aos-duration="1200"
      >
        <div className="max-w-7xl mx-auto px-6 pt-[5rem] pb-[3rem] flex flex-col justify-center items-center overflow-hidden">
          <h1 className="dm-serif-display text-center text-blue-500 lg:text-[3.1rem] md:text-[2.1rem] text-[1.5rem] lg:leading-[2.8rem] md:leading-[1.8rem] leading-[1.4rem] capitalize">
            Our
            <span
              className={`cormorant-garamond ps-3 pe-3 ${
                isDarkMode ? "text-white  backdrop-blur-md " : "text-blue-500"
              }`}
            >
              Clients
            </span>
            Say It Best
          </h1>
        </div>

        {/* Slider Section */}
        <div className="max-w-7xl mx-auto px-6 pt-[0rem] mb-[0rem] ">
          <div className="slider-container">
            <Slider {...settings} className="overflow-hidden h-[18.1rem]">
              {testimonials.map((item) => (
                <div key={item.name} className="px-[1rem]">
                  <div
                    className={`h-[12rem] flex flex-col justify-center items-center relative px-5 rounded-lg ${
                      isDarkMode ? "bg-white" : "bg-blue-100"
                    }`}
                  >
                    <h1 className="text-[1rem] font-bold uppercase text-black">
                      {item.name}
                    </h1>
                    <p className="mt-2 lg:text-[0.9rem] text-[0.8rem] lg:leading-[1.25rem] leading-[1.1rem] font-light text-center text-black">
                      {item.feedback}
                    </p>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;