"use client";

import React, { useEffect, useRef } from "react";
import { PageFlip } from "page-flip";

const FlipBook = () => {
  const flipBookRef = useRef(null);

  const images = [
    "/flipbook/page1.png",
    "/flipbook/page2.png",
    "/flipbook/page3.png",
  ];

  useEffect(() => {
    if (!flipBookRef.current) return;

    const container = flipBookRef.current;

    const calculateSize = () => {
      const screenWidth = window.innerWidth;
      let width = 600;
      let height = 800;

      if (screenWidth < 640) {
        // Mobile: width 90% of screen
        width = screenWidth * 0.9;
        height = (width * 4) / 3; // ratio 3:4
      }

      return { width, height };
    };

    const { width, height } = calculateSize();

    const pageFlip = new PageFlip(container, {
      width,
      height,
      size: "fixed",
      showCover: true,
      maxShadowOpacity: 0.5,
      mobileScrollSupport: true,
    });

    const pages = images.map((src) => {
      const page = document.createElement("div");
      page.className = "page";
      page.innerHTML = `
        <img 
          src="${src}" 
          alt="page" 
          style="width: 100%; height: 100%; object-fit: cover; border-radius: 10px;"
        />
      `;
      return page;
    });

    pageFlip.loadFromHTML(pages);

    return () => pageFlip.destroy();
  }, []);

  return (
    <div className="w-full flex justify-center py-12  pr-5">
      <div
        ref={flipBookRef}
        className="flipbook-container shadow-lg rounded-lg"
      />
    </div>
  );
};

export default FlipBook;
