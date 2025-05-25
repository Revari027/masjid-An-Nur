"use client";
import { Carousel } from "flowbite-react";
import Image from "next/image";
import React from "react";

const Dokumentasi = () => {
  const slides = [
    {
      src: "/assets/lebaran2.jpg",
      title: "Lebaran Idul Fitri",
      subtitle: "Remaja Masjid An-Nur",
    },
    {
      src: "/assets/maulid.jpg",
      title: "Maulid Nabi Muhammad SAW",
      subtitle: "Remaja Masjid An-Nur",
    },
    {
      src: "/assets/takbiran.jpg",
      title: "Pawai obor Takbiran",
      subtitle: "Remaja Masjid An-Nur",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4">
      <p className="text-center font-semibold text-black text-2xl sm:text-3xl md:text-4xl my-5 whitespace-nowrap">
        Dokumentasi Kegiatan
      </p>

      {/* Carousel */}
      <div className="h-64 sm:h-72 md:h-80 lg:h-96 xl:h-[30rem] 2xl:h-[36rem] rounded-xl overflow-hidden shadow-lg">
        <Carousel>
          {slides.map((slide, index) => (
            <div key={index} className="relative w-full h-full">
              <Image
                src={slide.src}
                alt={`Slide ${index + 1}`}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center text-white text-center px-4">
                <h2 className="text-2xl md:text-3xl font-bold">
                  {slide.title}
                </h2>
                <p className="text-sm md:text-lg mt-2">{slide.subtitle}</p>
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  );
};

export default Dokumentasi;
