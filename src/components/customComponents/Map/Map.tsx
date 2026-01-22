"use client"

import React from "react";
import { Button } from "@/components/ui/button";
import { Rocket, Lightbulb, Code, Trophy } from 'lucide-react';
import { Inter,Khand,Poppins } from 'next/font/google'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400']
})
const khandFont = Khand({
  subsets: ['latin'],
  weight: ['700']
})

const highlights = [
  {
    icon: Rocket,
    title: "Build Your Own Startup Project",
    description:
      "Turn your innovative ideas into real products. Conceptualize, develop, and launch your own startup-style projects under mentorship from industry experts, gaining practical experience in product design, development, and deployment.",
  },
  {
    icon: Lightbulb,
    title: "Entrepreneurship & Innovation Lab",
    description:
      "Work on projects that solve real-world problems using design thinking and lean startup methodology. Gain practical experience in market research, prototyping, and product validation while developing entrepreneurial skills.",
  },
  {
    icon: Code,
    title: "Technology Integration & Product Development",
    description:
      "Integrate multiple technologies like Add Technology Name frameworks into a single live product. Work in small teams like real startups, gaining experience in development, testing, and deployment.",
  },
  {
    icon: Trophy,
    title: "Pitch, Showcase & Recognition",
    description:
      "Take your project from idea to impact. Prepare live demos and pitch sessions, receive feedback from mentors and investors, and get opportunities for media recognition or incubator support, building a portfolio that impresses recruiters and investors.",
  },
];

const Map = () => {
  return (
    <section className="w-full bg-black py-12 md:py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className={`text-3xl sm:text-4xl lg:text-5xl text-[#ff0000] font-bold mb-4 ${khandFont.className}`}>
            Engineering Students from across India participate
          </h1>
          <p className={`text-base sm:text-lg lg:text-xl text-white ${poppins.className} max-w-4xl mx-auto`}>
            The One & Only Integration Level Research Based Summer Internship Program
          </p>
        </div>

        {/* Main Content Grid - Map Centered with Boxes Around */}
        <div className="relative mb-8">
          {/* Grid Layout for Boxes Around Map */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            
            {/* Top Left Box */}
            <div className="lg:col-span-1">
              <div className="group bg-[#111111] border border-gray-700 rounded-lg p-5 sm:p-6 hover:border-gray-600 transition-all duration-300 hover:shadow-lg h-full">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-12 h-12 bg-[#202020] rounded-lg flex items-center justify-center border border-gray-700 group-hover:border-gray-600 transition-colors">
                    <Rocket className="w-6 h-6 text-[#ff0000]" />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className={`text-lg sm:text-xl text-[#ff0000] mb-2 leading-tight ${khandFont.className}`}>
                      {highlights[0].title}
                    </h3>
                    <p className={`text-sm sm:text-base text-gray-300 leading-relaxed ${poppins.className}`}>
                      {highlights[0].description}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Right Box */}
            <div className="lg:col-span-1 lg:col-start-3">
              <div className="group bg-[#111111] border border-gray-700 rounded-lg p-5 sm:p-6 hover:border-gray-600 transition-all duration-300 hover:shadow-lg h-full">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-12 h-12 bg-[#202020] rounded-lg flex items-center justify-center border border-gray-700 group-hover:border-gray-600 transition-colors">
                    <Code className="w-6 h-6 text-[#ff0000]" />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className={`text-lg sm:text-xl text-[#ff0000] mb-2 leading-tight ${khandFont.className}`}>
                      {highlights[2].title}
                    </h3>
                    <p className={`text-sm sm:text-base text-gray-300 leading-relaxed ${poppins.className}`}>
                      {highlights[2].description}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Center - Map */}
            <div className="lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 order-first lg:order-none flex items-center justify-center">
              <div className="w-full flex items-center justify-center min-h-[300px] sm:min-h-[350px] lg:min-h-[400px]">
                <img 
                  src="/assets/map/map.png" 
                  className="w-full h-auto max-w-full object-contain" 
                  alt="India Map showing participating colleges and universities" 
                />
              </div>
            </div>

            {/* Bottom Left Box */}
            <div className="lg:col-span-1 lg:row-start-2">
              <div className="group bg-[#111111] border border-gray-700 rounded-lg p-5 sm:p-6 hover:border-gray-600 transition-all duration-300 hover:shadow-lg h-full">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-12 h-12 bg-[#202020] rounded-lg flex items-center justify-center border border-gray-700 group-hover:border-gray-600 transition-colors">
                    <Lightbulb className="w-6 h-6 text-[#ff0000]" />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className={`text-lg sm:text-xl text-[#ff0000] mb-2 leading-tight ${khandFont.className}`}>
                      {highlights[1].title}
                    </h3>
                    <p className={`text-sm sm:text-base text-gray-300 leading-relaxed ${poppins.className}`}>
                      {highlights[1].description}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Right Box */}
            <div className="lg:col-span-1 lg:col-start-3 lg:row-start-2">
              <div className="group bg-[#111111] border border-gray-700 rounded-lg p-5 sm:p-6 hover:border-gray-600 transition-all duration-300 hover:shadow-lg h-full">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-12 h-12 bg-[#202020] rounded-lg flex items-center justify-center border border-gray-700 group-hover:border-gray-600 transition-colors">
                    <Trophy className="w-6 h-6 text-[#ff0000]" />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className={`text-lg sm:text-xl text-[#ff0000] mb-2 leading-tight ${khandFont.className}`}>
                      {highlights[3].title}
                    </h3>
                    <p className={`text-sm sm:text-base text-gray-300 leading-relaxed ${poppins.className}`}>
                      {highlights[3].description}
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Apply Now Button */}
        <div className="flex justify-center">
          <a href="/application-form">
            <Button
              size="lg"
              className={`bg-[#ff0000] hover:bg-red-800 text-white font-semibold transition-all duration-300 hover:scale-105 px-10 sm:px-12 py-6 sm:py-7 rounded-lg shadow-lg ${khandFont.className}`}
            >
              Apply Now
            </Button>
          </a>
        </div>

      </div>
    </section>
  );
};

export default Map;