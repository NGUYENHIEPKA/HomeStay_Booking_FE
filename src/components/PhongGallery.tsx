"use client";

import { useState, useEffect, useCallback } from "react";

interface Anh {
  f: string;
  max: number;
  maxh: number;
}

interface Props {
  slug: string;
  anhList: Anh[];
}

export default function PhongGallery({ slug, anhList }: Props) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const close = useCallback(() => setLightboxIdx(null), []);
  const prev = useCallback(() => setLightboxIdx((i) => (i != null ? (i - 1 + anhList.length) % anhList.length : 0)), [anhList.length]);
  const next = useCallback(() => setLightboxIdx((i) => (i != null ? (i + 1) % anhList.length : 0)), [anhList.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", handler);
    document.documentElement.classList.add("lb-open");
    return () => {
      document.removeEventListener("keydown", handler);
      document.documentElement.classList.remove("lb-open");
    };
  }, [lightboxIdx, close, prev, next]);

  if (anhList.length === 0) {
    return (
      <div className="ph-gallery">
        <div className="ph-item">
          <img src={`/trang-chu-img/${slug === "nha-go" ? "nha-go-chu-a" : slug}.webp`} alt="" />
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="ph-gallery">
        {anhList.map((anh, i) => (
          <a
            key={anh.f}
            className="ph-item"
            href="#"
            onClick={(e) => { e.preventDefault(); setLightboxIdx(i); }}
          >
            <img
              src={`/phong/${slug}/${anh.f}-480.webp`}
              srcSet={`/phong/${slug}/${anh.f}-480.webp 480w, /phong/${slug}/${anh.f}-960.webp 960w`}
              sizes="(max-width:600px) 50vw, 33vw"
              alt={`${slug} ảnh ${i + 1}`}
              loading={i < 3 ? "eager" : "lazy"}
            />
          </a>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div className="lb" onClick={close}>
          <img
            src={`/phong/${slug}/${anhList[lightboxIdx].f}-${anhList[lightboxIdx].max}.webp`}
            alt={`${slug} ảnh ${lightboxIdx + 1}`}
            onClick={(e) => e.stopPropagation()}
          />
          <button className="lb-close" onClick={close} aria-label="Đóng">×</button>
          {anhList.length > 1 && (
            <>
              <button className="lb-prev" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Ảnh trước">‹</button>
              <button className="lb-next" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Ảnh sau">›</button>
            </>
          )}
          <div className="lb-count">{lightboxIdx + 1} / {anhList.length}</div>
        </div>
      )}
    </>
  );
}
