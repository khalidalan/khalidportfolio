import Photo from "@/components/Photo";
import Socials from "@/components/Socials";
import Stats from "@/components/Stats";
import { Button } from "@/components/ui/button";
import { FiDownload } from "react-icons/fi";
function Home() {
  return (
    <section className="h-full">
      <div className="container mx-auto h-full">
        <div className="flex flex-col items-center justify-between xl:flex-row xl:pt-8 xl:pb-24">
          <div className="text-center xl:text-left order-2 xl:order-none">
            <span className="text-xl">Frontend Developer</span>
            <h1 className="text-5xl font-semibold xl:text-[80px] leading-[1.1] mb-6">
              Hello I'm <br />{" "}
              <span className="text-purple-400">Khalid Qotb</span>
            </h1>
            <p className="max-w-[500px] mb-9 text-white/80 ">
              I'm a front-end developer who builds modern, responsive websites
              with React and Tailwind CSS. focus on design, speed, and great
              user experience.
            </p>

            <div className="flex flex-col items-center gap-8 xl:flex-row ">
              <a href="/cv.pdf" download>
                <Button
                  variant={"outline"}
                  size={"lg"}
                  className="uppercase flex items-center gap-2"
                >
                  <span>Download CV</span>
                  <FiDownload className="text-xl" />
                </Button>
              </a>

              <div className="mb-8 xl:mb-0">
                <Socials
                  containerStyles="flex gap-6"
                  iconStyles="w-9 h-9 border border-purple-400 rounded-full flex items-center justify-center text-purple-400 text-base hover:text-[#1c1c22] hover:bg-purple-400 hover:transition-all duration-500"
                />
              </div>
            </div>
          </div>
          <div className="order-1 xl:order-none mb-8 xl:mb-0">
            <Photo />
          </div>
        </div>
      </div>

      <Stats />
    </section>
  );
}

export default Home;
