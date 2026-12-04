"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./TravelGallery.module.css";

export default function TravelGalleryClient({ location, photos }) {
  const router = useRouter();
  const [selected, setSelected] = useState(null);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <button className={styles.back} onClick={() => router.back()}>
          ← Back
        </button>
        <h1 className={styles.title}>{location.label}</h1>
        <p className={styles.subtitle}>Travel Photos</p>
      </header>

      {photos.length === 0 ? (
        <div className={styles.empty}>
          <p>No photos yet.</p>
          <p className={styles.hint}>
            Add images to <code>public/images/travel/{location.id}/</code>
          </p>
        </div>
      ) : (
        <div className={styles.grid}>
          {photos.map((photo, i) => (
            <button
              key={photo}
              className={styles.gridItem}
              onClick={() => setSelected(i)}
            >
              <img
                src={`/images/travel/${location.id}/${photo}`}
                alt={`${location.label} — photo ${i + 1}`}
                className={styles.photo}
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {selected !== null && (
        <div className={styles.lightbox} onClick={() => setSelected(null)}>
          <button className={styles.lightboxClose}>×</button>
          <button
            className={styles.lightboxPrev}
            onClick={(e) => {
              e.stopPropagation();
              setSelected((selected - 1 + photos.length) % photos.length);
            }}
          >
            ‹
          </button>
          <img
            src={`/images/travel/${location.id}/${photos[selected]}`}
            alt={`${location.label} — photo ${selected + 1}`}
            className={styles.lightboxImg}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className={styles.lightboxNext}
            onClick={(e) => {
              e.stopPropagation();
              setSelected((selected + 1) % photos.length);
            }}
          >
            ›
          </button>
          <span className={styles.lightboxCount}>
            {selected + 1} / {photos.length}
          </span>
        </div>
      )}
    </div>
  );
}
