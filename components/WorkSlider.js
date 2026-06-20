import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

import { Pagination } from "swiper";

import Image from "next/image";

// data
const workSlides = {
  slides: [
    {
      images: [
        {
          title: "title",
          path: "/prject_dcMind.png",
          link: "https://github.com/lasinore-UMA/Docmind-AI",
        },
        {
          title: "title",
          path: "/prject_new.png",
          link: "https://ayurgha-medi-center.vercel.app/",
        },
        {
          title: "title",
          path: "/project2.png",
          link: "https://ravindu-ish.vercel.app/",
        },

        {
          title: "title",
          path: "/project4.png",
          link: "https://ravinduish.vercel.app/",
        },
      ],
    },
    {
      images: [
        {
          title: "title",
          path: "/project5.png",
          link: "",
        },
        // {
        //   title: "title",
        //   path: "/project1.png",
        //   link: "https://8848portal.infinitycode.com.au/",
        // },
        {
          title: "title",
          path: "/project6.png",
          link: "https://ayurgha-medi.vercel.app/",
        },
        {
          title: "title",
          path: "/project0.png",
          link: "https://github.com/RavinduISHA/Memories?tab=readme-ov-file",
        },
        // {
        //   title: 'title',
        //   path: '/thumb3.jpg',
        // },
      ],
    },
  ],
};

// icons
import { BsArrowRight } from "react-icons/bs";

const WorkSlider = () => {
  return (
    <Swiper
      spaceBetween={20}
      pagination={{ clickable: true }}
      modules={[Pagination]}
      className="h-[400px] md:h-[500px]"
    >
      {workSlides.slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 h-full">
            {slide.images.map((image, idx) => (
              <a
                key={idx}
                href={image.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl shadow-lg h-[180px] md:h-[220px]"
              >
                {/* Image */}
                <Image
                  src={image.path}
                  alt={image.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition-all duration-500" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <h3 className="text-lg md:text-xl font-semibold mb-3">
                    Live Project
                  </h3>

                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <span>View Project</span>
                    <BsArrowRight />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default WorkSlider;
