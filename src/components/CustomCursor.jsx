import React, { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const cursorDot = useRef(null);
  const cursorOutline = useRef(null);
  
  // By default true manenge, par agle hi second real-time check update kar dega
  const [isDesktop, setIsDesktop] = useState(true); 

  // 1. Real-time Device Tracker (DevTools toggling ke liye perfect)
  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    
    // Initial check
    setIsDesktop(mediaQuery.matches);

    // Jab bhi screen type change ho (jaise console/mobile view on/off karna)
    const handleDeviceChange = (e) => {
      setIsDesktop(e.matches); // Mouse hai toh true, Touch hai toh false
    };

    mediaQuery.addEventListener('change', handleDeviceChange);

    return () => {
      mediaQuery.removeEventListener('change', handleDeviceChange);
    };
  }, []);

  // 2. Cursor Logic (Sirf tab chalega jab isDesktop true hoga)
  useEffect(() => {
    if (!isDesktop) return; // Agar touch device/mobile view hai toh aage badho hi mat

    const handleMouseMove = (e) => {
      const posX = e.clientX;
      const posY = e.clientY;

      if (cursorDot.current && cursorOutline.current) {
        cursorDot.current.style.left = `${posX}px`;
        cursorDot.current.style.top = `${posY}px`;

        cursorOutline.current.animate(
          { left: `${posX}px`, top: `${posY}px` },
          { duration: 400, fill: "forwards", easing: "ease-out" }
        );
      }
    };

    const handleMouseEnter = () => {
      if (cursorDot.current && cursorOutline.current) {
        cursorOutline.current.style.width = "65px";
        cursorOutline.current.style.height = "65px";
        cursorOutline.current.style.backgroundColor = "rgba(255, 255, 255, 0.3)";
        cursorOutline.current.style.borderColor = "rgba(167, 139, 250, 1)";
        cursorOutline.current.style.boxShadow = "0 0 20px rgba(167, 139, 250, 0.4)";
        cursorDot.current.style.transform = "translate(-50%, -50%) scale(0)";
      }
    };

    const handleMouseLeave = () => {
      if (cursorDot.current && cursorOutline.current) {
        cursorOutline.current.style.width = "40px";
        cursorOutline.current.style.height = "40px";
        cursorOutline.current.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
        cursorOutline.current.style.borderColor = "rgba(255, 255, 255, 0.8)";
        cursorOutline.current.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.1), inset 0 2px 4px rgba(255,255,255,0.5)";
        cursorDot.current.style.transform = "translate(-50%, -50%) scale(1)";
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    const hoverTargets = document.querySelectorAll(".hover-target, a, button");
    hoverTargets.forEach((target) => {
      target.addEventListener("mouseenter", handleMouseEnter);
      target.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      hoverTargets.forEach((target) => {
        target.removeEventListener("mouseenter", handleMouseEnter);
        target.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, [isDesktop]); // Jab bhi isDesktop change hoga, ye effect restart hoga

  // Agar user phone par hai ya mobile view me hai, toh render hi mat karo
  if (!isDesktop) return null;

  return (
    <>
      <div ref={cursorDot} className="cursor-dot"></div>
      <div ref={cursorOutline} className="cursor-outline"></div>
    </>
  );
};

export default CustomCursor;