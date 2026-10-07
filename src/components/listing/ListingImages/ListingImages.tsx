"use client";

import Image from "next/image";
import { ImageOff } from "lucide-react";
import { useState } from "react";
import { Card } from "@/components/ui/Card/Card";
import styles from "./ListingImages.module.css";

interface ListingImagesProps {
  imageUrls: string[];
  title: string;
}

export function ListingImages({ imageUrls, title }: ListingImagesProps) {
  const [active, setActive] = useState(0);

  if (imageUrls.length === 0) {
    return (
      <Card size="md" className={styles.empty}>
        <ImageOff size={22} color="#8a8a7c" />
        <span>No photos found on this listing</span>
      </Card>
    );
  }

  const current = imageUrls[Math.min(active, imageUrls.length - 1)];

  return (
    <Card size="md" className={styles.card}>
      <div className={styles.main}>
        <Image src={current} alt={title} fill sizes="(max-width: 1080px) 100vw, 640px" className={styles.mainImage} priority />
      </div>
      {imageUrls.length > 1 && (
        <div className={styles.thumbs}>
          {imageUrls.map((url, index) => (
            <button
              key={url}
              type="button"
              className={index === active ? `${styles.thumb} ${styles.thumbActive}` : styles.thumb}
              onClick={() => setActive(index)}
              aria-label={`Photo ${index + 1} of ${imageUrls.length}`}
            >
              <Image src={url} alt="" fill sizes="64px" className={styles.thumbImage} />
            </button>
          ))}
        </div>
      )}
    </Card>
  );
}
