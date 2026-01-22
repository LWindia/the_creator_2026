import React from 'react';
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Inter, Poppins } from 'next/font/google';

const poppins = Poppins({
   subsets: ['latin'],
   weight: ['400']
});

const technologies = [
  { name: "Machine Learning", image:"/assets/TechStackLogo/machine learning.png", category: "AI/ML" },
  { name: "Cloud Computing", image:"/assets/TechStackLogo/cloud computing.png", category: "Cloud" },
  { name: "Python Programming", image: "/assets/TechStackLogo/Python-Emblem.png", category: "Programming" },
  { name: "RedHat Linux", image:"/assets/TechStackLogo/linux7.png", category: "OS" },
  { name: "App Development", image: "/assets/TechStackLogo/mobile.png", category: "Development" },
  { name: "FullStack", image:"/assets/TechStackLogo/11096817.png", category: "Web Dev" },
  { name: "GenerativeAI", image:"/assets/TechStackLogo/ChatGPT-Logo.svg.png", category: "AI" },
  { name: "DevOps", image:"/assets/TechStackLogo/devops.png", category: "Automation" },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function TechStack() {
  return (
    <section className="container bg-black mx-auto px-4 py-4 md:py-8">
      <div className="grid mx-auto gap-6 md:gap-8 lg:grid-cols-2 lg:gap-12 items-center max-w-6xl">
        <div className="space-y-3 md:space-y-4 w-full mx-auto">
          <h1 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl text-[#ff0000] font-bold tracking-tight text-center sm:text-left leading-tight">
            Learn, Research, Integrate & Build Live Industry-Based Summer Internship Projects
          </h1>
          <p className={`text-xs sm:text-sm md:text-2xl text-white ${poppins.className} text-center sm:text-left`}>
            Master modern technologies through hands-on training with industry-standard tools and frameworks.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-x-12 gap-y-6 sm:gap-y-4 w-full"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {technologies.map((tech) => {
            // Encode the image path to handle spaces in filenames
            const encodedImagePath = tech.image ? encodeURI(tech.image) : "/placeholder.svg";
            
            return (
              <motion.div key={tech.name} variants={item} className="flex justify-center">
                <Card className="group relative flex flex-col items-center bg-white justify-center w-full max-w-[140px] sm:w-24 sm:max-w-none h-28 sm:h-24 space-y-1 sm:space-y-2 overflow-hidden p-3 sm:p-2 text-white rounded-lg shadow-lg hover:shadow-xl transition">
                  <div className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16">
                    <img
                      src={encodedImagePath}
                      alt={`${tech.name} logo`}
                      className="w-full h-full object-contain transition-transform group-hover:scale-110"
                      onError={(e) => {
                        // Fallback to placeholder if image fails to load
                        e.currentTarget.src = "/placeholder.svg";
                      }}
                    />
                  </div>
                  <p className="text-[10px] sm:text-xs font-medium text-center text-black leading-tight px-1">{tech.name}</p>
                  <div className="absolute inset-0 bg-black/60 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center">
                    <p className="text-black text-[8px] sm:text-[10px] font-semibold">{tech.category}</p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
