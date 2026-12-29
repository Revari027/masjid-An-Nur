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
    <section className="mx-auto max-w-7xl px-5 py-16">

      <h2 className="my-4 text-center text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">
        Dokumentasi Kegiatan
      </h2>
      <p className="mx-auto mb-8 max-w-xl text-center text-slate-600">Cerita dan kenangan dari kegiatan yang mempererat ukhuwah di Masjid An-Nur.</p>

      {/* Carousel */}
      <div className="h-64 overflow-hidden rounded-3xl shadow-xl sm:h-80 md:h-[28rem]">
        <Carousel>
          {slides.map((slide, index) => (
            <div key={index} className="relative w-full h-full">
              <Image
                src={slide.src}
                alt={slide.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-emerald-950/85 via-black/20 to-transparent px-4 pb-12 text-center text-white">
                <h2 className="text-2xl md:text-3xl font-bold">
                  {slide.title}
                </h2>
                <p className="text-sm md:text-lg mt-2">{slide.subtitle}</p>
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
};

export default Dokumentasi;
