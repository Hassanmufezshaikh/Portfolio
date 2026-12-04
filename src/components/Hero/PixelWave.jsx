"use client";

import { useRef, useEffect, useCallback } from "react";
import gsap from "gsap";

function PixelWave({ src, alt, className }) {
  const canvasRef = useRef(null);
  const imgRef = useRef(null);
  const waveRef = useRef({ x: -0.3, y: 0.5 });
  const animRef = useRef(null);
  const rafRef = useRef(null);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img || !img.complete) return;

    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    /* Draw the sharp image first */
    ctx.drawImage(img, 0, 0, w, h);

    const wave = waveRef.current;
    const cols = 28;
    const rows = 36;
    const cellW = Math.ceil(w / cols);
    const cellH = Math.ceil(h / rows);

    /* For each grid cell, calculate distance from wave center */
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const cx = (col + 0.5) / cols;
        const cy = (row + 0.5) / rows;

        const dx = cx - wave.x;
        const dy = cy - wave.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        /* Wave band — pixelation strongest in a ring around wave center */
        const bandWidth = 0.18;
        const bandCenter = 0.12;
        const proximity = Math.abs(dist - bandCenter) / bandWidth;
        const intensity = Math.max(0, 1 - proximity * proximity);

        if (intensity < 0.05) continue;

        const x = col * cellW;
        const y = row * cellH;

        /* Variable block size based on intensity */
        const blockSize = Math.round(2 + intensity * 10);

        /* Sample the center color of the block */
        const sx = Math.min(x + Math.floor(cellW / 2), w - 1);
        const sy = Math.min(y + Math.floor(cellH / 2), h - 1);
        const pixel = ctx.getImageData(sx, sy, 1, 1).data;

        /* Draw pixelated block with transparency based on intensity */
        ctx.globalAlpha = intensity * 0.7;
        ctx.fillStyle = `rgb(${pixel[0]},${pixel[1]},${pixel[2]})`;

        /* Draw larger blocks for pixelation feel */
        const bx = Math.floor(x / blockSize) * blockSize;
        const by = Math.floor(y / blockSize) * blockSize;
        ctx.fillRect(bx, by, blockSize, blockSize);
      }
    }

    ctx.globalAlpha = 1;
    rafRef.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;
    imgRef.current = img;

    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      /* Match canvas to displayed size for sharpness */
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      /* Start render loop */
      rafRef.current = requestAnimationFrame(draw);

      /* GSAP infinite wave animation — top-left to bottom-right diagonal */
      const wave = waveRef.current;
      wave.x = -0.3;
      wave.y = -0.3;

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });
      tl.to(wave, {
        x: 1.3,
        y: 1.3,
        duration: 4,
        ease: "sine.inOut",
      }).to(wave, {
        x: -0.3,
        y: -0.3,
        duration: 0.01,
      });

      animRef.current = tl;
    };

    /* Handle resize */
    const onResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (animRef.current) animRef.current.kill();
    };
  }, [src, draw]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className={className}
        aria-label={alt}
        role="img"
        style={{ width: "100%", height: "100%" }}
      />
      {/* Hidden img for accessibility / SEO */}
      <img src={src} alt={alt} style={{ display: "none" }} />
    </>
  );
}

export default PixelWave;
