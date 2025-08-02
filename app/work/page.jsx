"use client";

import { motion } from "framer-motion";
import React, { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { BsArrowUpRight, BsGithub } from "react-icons/bs";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import Link from "next/link";
import Image from "next/image";
import { Description } from "@radix-ui/react-dialog";
import WorkSliderBtns from "@/components/WorkSliderBtns";

const projects = [
  {
    num: "01",
    category: "frontend",
    title: "E-Commerce Website",
    description:
      "A fully responsive multi-language e-commerce website built with React and Tailwind CSS. Supports RTL layouts, Firebase Authentication, and smooth user experience with features like product pages, cart management, and secure checkout.",
    stack: [
      { name: "Html 5" },
      { name: "Tailwind" },
      { name: "Javascript" },
      { name: "React" },
    ],
    image: "/assets/work/thumb1.png",
    live: "https://khalid-e-commerce.vercel.app/",
    github: "https://github.com/khalidalan/E-commerce",
  },

  {
    num: "02",
    category: "frontend",
    title: "Notes App",
    description:
      "A simple and clean note-taking web application that allows users to add, edit, and delete notes. Built with vanilla JavaScript, HTML, and CSS. Data is stored in local storage for quick access.",
    stack: [{ name: "Html 5" }, { name: "Css" }, { name: "Javascript" }],
    image: "/assets/work/thumb2.png",
    live: "https://khalidalan.github.io/Notes-App/",
    github: "https://github.com/khalidalan/Notes-App",
  },

  {
    num: "03",
    category: "frontend",
    title: "Personal Portfolio",
    description:
      "A personal portfolio website showcasing my skills, projects, and contact information. Fully responsive and optimized for different screen sizes. Clean layout and easy navigation.",
    stack: [{ name: "Html 5" }, { name: "Css" }],
    image: "/assets/work/thumb3.png",
    live: "https://khalidalan.github.io/personal-website-/",
    github: "https://github.com/khalidalan/personal-website-",
  },
];

function Work() {
  const [project, setProject] = useState(projects[0]);

  const handleSlideChange = (swiper) => {
    const currentIndex = swiper.activeIndex;
    setProject(projects[currentIndex]);
  };
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
      }}
      className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-0"
    >
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row xl:gap-8">
          <div className="w-full xl:w-[50%] xl:h-[460px] flex flex-col xl:justify-between order-2 xl:order-none">
            <div className="flex flex-col gap-8 h-[50%]">
              <div className="text-8xl leading-none font-extrabold text-transparent text-outline">
                {project.num}
              </div>
              <h2 className="text-[42px] font-bold leading-none to-white group-hover:text-purple-400 transition-all duration-500 capitalize">
                {project.category} project
              </h2>

              <p className="text-white/60 ">{project.description}</p>

              <ul className="flex gap-4">
                {project.stack.map((item, index) => {
                  return (
                    <li key={index} className="text-xl text-purple-400">
                      {item.name}
                      {index !== project.stack.length - 1 && ","}
                    </li>
                  );
                })}
              </ul>

              <div className="border border-white/20 "></div>
              <div className="flex items-center gap-4">
                <Link href={project.live} target="_blank">
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group">
                        <BsArrowUpRight className="text-white text-3xl group-hover:text-purple-400" />
                      </TooltipTrigger>
                      <TooltipContent>Live Project</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Link>

                <Link href={project.github} target="_blank">
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group">
                        <BsGithub className="text-white text-3xl group-hover:text-purple-400" />
                      </TooltipTrigger>
                      <TooltipContent>Github repository</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Link>
              </div>
            </div>
          </div>
          <div className="w-full xl:w-[50%]">
            <Swiper
              spaceBetween={30}
              slidesPerView={1}
              className="xl:h-[520px]  mb-12"
              onSlideChange={handleSlideChange}
            >
              {projects.map((project, index) => {
                return (
                  <SwiperSlide key={index}>
                    <div className="h-[460px] relative group flex justify-center items-center ">
                      <div className="absolute top-0 bottom-0 w-full h-full bg-black/10 z-10"></div>
                      <div className="relative w-full h-full">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-contain    group-hover:scale-105 transition-all duration-500"
                        />
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}

              <WorkSliderBtns
                containerStyles="flex gap-2 absolute right-0 bottom-[calc(50%_-_22px)] xl:bottom-0 z-20 w-full justify-between xl:w-max xl:justify-none"
                btnStyles={
                  "bg-purple-400 hover:bg-purple-500 text-[#1c1c22] text-[22px] w-[44px] h-[44px] flex justify-center items-center transition-all duration-500 "
                }
              />
            </Swiper>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default Work;
