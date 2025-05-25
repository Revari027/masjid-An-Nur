"use client";

import React, { useEffect, useRef } from "react";
import { PageFlip } from "page-flip";

const FlipBook = () => {
  const flipBookRef = useRef(null);

  // Daftar gambar halaman flipbook (sesuaikan path gambarmu)
  const images = [
    "/flipbook/page1.png",
    "/flipbook/page2.png",
    "/flipbook/page3.png",
  ];

  useEffect(() => {
    if (!flipBookRef.current) return;

    // Inisialisasi PageFlip dengan opsi
    const pageFlip = new PageFlip(flipBookRef.current, {
      width: 600,
      height: 800,
      size: "fixed", // ukuran tetap
      minWidth: 315,
      maxWidth: 1000,
      minHeight: 420,
      maxHeight: 1350,
      maxShadowOpacity: 0.5,
      showCover: true,
      mobileScrollSupport: false,
    });

    // Buat elemen halaman dari daftar gambar
    const pages = images.map((src) => {
      const page = document.createElement("div");
      page.className = "page";
      page.style.width = "100%";
      page.style.height = "100%";
      page.innerHTML = `
        <img 
          src="${src}" 
          alt="page" 
          style="width: 100%; height: 100%; object-fit: cover; border-radius: 10px;"
        />
      `;
      return page;
    });

    // Muat halaman ke flipbook
    pageFlip.loadFromHTML(pages);

    // Cleanup saat komponen unmount
    return () => pageFlip.destroy();
  }, []);

  return (
    <div className="w-full flex justify-center py-10">
      <div
        ref={flipBookRef}
        className="shadow-lg rounded-lg"
        style={{ width: 600, height: 800 }}
      />
    </div>
  );
};

export default FlipBook;
