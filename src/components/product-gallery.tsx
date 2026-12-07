"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { Photo } from "@/data/product";
import { sitePath } from "@/lib/site-path";
import styles from "./product-gallery.module.css";

export default function ProductGallery({ photos, title }: { photos: Photo[]; title: string }) {
  const [current, setCurrent] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  if (!photos.length) return null;
  const change = (step: number) => setCurrent((index) => (index + step + photos.length) % photos.length);
  const photo = photos[current];
  const description = (index: number) => `${title}, фото ${index + 1} из ${photos.length}`;
  function move(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      change(event.key === "ArrowRight" ? 1 : -1);
    }
  }

  return (
    <div className={styles.gallery}>
      <button ref={openButton} className={`${styles.large} image-hover`} aria-label="Увеличить фото" onClick={() => dialog.current?.showModal()}>
        <img src={sitePath(photo.src)} width={photo.width} height={photo.height} alt={description(current)} fetchPriority="high" />
        <span className={styles.expand} aria-hidden="true">+</span>
      </button>
      {photos.length > 1 && <div className={styles.thumbs} aria-label="Фотографии товара">
        {photos.map((item, index) => (
          <button type="button" key={item.src} onClick={() => setCurrent(index)} aria-label={`Фото ${index + 1}`} aria-pressed={current === index}>
            <img src={sitePath(item.src)} width={item.width} height={item.height} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>}
      <dialog ref={dialog} className={styles.dialog} aria-label="Просмотр фотографий товара" onKeyDown={move} onClose={() => openButton.current?.focus()} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <div className={styles.lightbox}>
          <div className={styles.toolbar}>
            <p aria-live="polite">{current + 1} из {photos.length}</p>
            <button type="button" onClick={() => dialog.current?.close()} autoFocus>Закрыть <span aria-hidden="true">×</span></button>
          </div>
          <img src={sitePath(photo.src)} width={photo.width} height={photo.height} alt={description(current)} loading="lazy" />
          {photos.length > 1 && <div className={styles.pager}>
            <button type="button" onClick={() => change(-1)}>Назад</button>
            <button type="button" onClick={() => change(1)}>Вперёд</button>
          </div>}
        </div>
      </dialog>
    </div>
  );
}
