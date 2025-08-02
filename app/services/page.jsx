"use client";

import { BsArrowDownRight } from "react-icons/bs";

import Link from "next/link";
import { number } from "framer-motion";

const services = [
  {
    num: "01",
    title: "Front-End Development",
    description:
      "Building modern, responsive websites using React, Tailwind CSS, and best coding practices.",
    href: "https://khalid-e-commerce.vercel.app/",
  },
  {
    num: "02",
    title: "UI Implementation",
    description:
      "Translating Figma or design files into pixel-perfect, interactive user interfaces.",
    href: "https://khalidalan.github.io/Manage/",
  },
  {
    num: "03",
    title: "Website Localization",
    description:
      "Creating multilingual websites with full RTL support to enhance accessibility and reach.",
    href: "https://khalid-e-commerce.vercel.app/",
  },
  {
    num: "04",
    title: "Performance Boost",
    description:
      "Improving site speed, SEO readiness, and mobile responsiveness for better user experience.",
    href: "https://khalidalan.github.io/Notes-App/",
  },
];

import { motion } from "framer-motion";

function Services() {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-0">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 0.4, ease: "easeIn" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-[60px]"
        >
          {services.map((services, index) => {
            return (
              <div
                key={index}
                className="flex-1 flex flex-col justify-center gap-6 group"
              >
                <div className="w-full flex justify-between items-center">
                  <div className="text-5xl font-extrabold text-outline text-transparent cursor-pointer transition-all duration-500 ">
                    {services.num}
                  </div>
                  <Link
                    target="_blank"
                    href={services.href}
                    className="w-[70px] h-[70px] rounded-full bg-white group-hover:bg-purple-400 transition-all duration-500 flex justify-center items-center hover:-rotate-45"
                  >
                    <BsArrowDownRight className="text-[#1c1c22] text-3xl" />
                  </Link>
                </div>
                <h2 className="text-[42px]  font-bold leading-none text-white group-hover:text-purple-400 transition-all duration-500">{services.title}</h2>
                <p className="text-white/60 ">{services.description}</p>
                <div className="border-b border-white/20 w-full "></div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Services;
