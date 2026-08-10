"use client";

import { useState, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    quote:
      "Working with Siam was an absolute pleasure. He transformed our e-commerce vision into a fast, responsive, and seamless MERN stack application with incredible attention to detail.",
    name: "Jhon Smith",
    role: "CEO, TechBrand",
  },
  {
    id: 2,
    quote:
      "Extremely skilled in Next.js and Tailwind CSS. He built our web application with pixel-perfect design accuracy and delivered well ahead of the deadline. Highly recommended!",
    name: "Alex Rivera",
    role: "Product Manager",
  },
  {
    id: 3,
    quote:
      "The UI/UX integration and backend performance were top-notch. Siam handles full-stack challenges efficiently and communicates clearly throughout the development process.",
    name: "Sarah Jenkins",
    role: "Founder, StyleHub",
  },
  {
    id: 4,
    quote:
      "Outstanding communication and technical expertise. He resolved complex React state issues effortlessly and delivered a clean, scalable codebase.",
    name: "Michael Chen",
    role: "CTO, DevScale",
  },
];

export default function ClientFeedback() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto Slider (every 4 seconds if not hovered)
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      handleNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [currentIndex, isPaused]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className="bg-white py-16 px-6 md:px-12 lg:px-20 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 items-start">
          
          {/* Header Section */}
          <div className="lg:col-span-1">
            <span className="text-[#FF9D42] text-lg font-medium tracking-wide">
              Testimonial
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-black mt-2 leading-tight">
              <span className="relative inline-block">
                C
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[#FFB03A] rounded-full -z-10" />
              </span>
              lient <br />
              feedback
            </h2>

            {/* Navigation Buttons (Left & Right Arrow) */}
            <div className="flex items-center gap-3 mt-8">
              <button
                onClick={handlePrev}
                className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center text-black hover:bg-black hover:text-white transition-all cursor-pointer"
                aria-label="Previous Slide"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <button
                onClick={handleNext}
                className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center text-black hover:bg-black hover:text-white transition-all cursor-pointer"
                aria-label="Next Slide"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Testimonials Slider Area */}
          <div
            className="lg:col-span-3 relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${currentIndex * 100}%)`,
                }}
              >
                {testimonials.map((item) => (
                  <div
                    key={item.id}
                    className="w-full flex-shrink-0 px-2 sm:px-4 flex flex-col justify-between"
                  >
                    <div>
                      {/* Quote Icon */}
                      <div className="text-black mb-4">
                        <svg
                          width="36"
                          height="36"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-2.638 3.995-4.849h-4v-11h9.983zm14.017 0v7.391c0 5.704-3.748 9.57-9 10.609l-.996-2.151c2.433-.917 3.996-2.638 3.996-4.849h-3.983v-11h9.983z" />
                        </svg>
                      </div>

                      {/* Feedback Content */}
                      <p className="text-gray-800 text-lg md:text-xl leading-relaxed mb-6 font-normal max-w-2xl">
                        “{item.quote}”
                      </p>
                    </div>

                    {/* Client Name & Line Divider */}
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-[2px] bg-gray-400"></span>
                        <h3 className="font-bold text-black text-lg">
                          {item.name}
                        </h3>
                      </div>
                      <p className="text-sm text-gray-500 ml-11">{item.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-start gap-2 mt-8 ml-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === index
                      ? "w-8 bg-[#FF9D42]"
                      : "w-2.5 bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}