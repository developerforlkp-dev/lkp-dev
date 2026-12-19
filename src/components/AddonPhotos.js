import React, { useState } from "react";
import FullScreenImage from "./FullScreenImage";

const collectImages = (item, formatImage) => {
  const addon = item.addon || item;
  const references = [addon, item].flatMap(source => [
    ...(Array.isArray(source.imageUrls) ? source.imageUrls : []),
    source.imageUrl,
    source.image,
    source.coverImageUrl,
    source.coverPhotoUrl,
  ]);

  return [...new Set(references
    .filter(url => typeof url === "string" && url.trim())
    .map(formatImage)
    .filter(Boolean))];
};

export default function AddonPhotos({ item, formatImage, className, style, fallback = null, name }) {
  const [activeImage, setActiveImage] = useState(null);
  const images = collectImages(item, formatImage);
  const addon = item.addon || item;
  const title = name || addon.title || addon.name || "add-on";

  if (!images.length) return fallback;

  return (
    <>
      <button
        type="button"
        className={className}
        aria-label={`View ${images.length} ${images.length === 1 ? "photo" : "photos"} of ${title}`}
        aria-haspopup="dialog"
        onClick={() => setActiveImage(0)}
        style={{ width: "100%", height: "100%", position: "relative", padding: 0, border: 0, overflow: "hidden", cursor: "pointer", background: "transparent", ...style }}
      >
        <img src={images[0]} alt={title} loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
        {images.length > 1 && (
          <span aria-hidden="true" style={{ position: "absolute", bottom: 4, right: 4, borderRadius: 4, padding: "2px 4px", fontSize: 10, lineHeight: 1.2, background: "rgba(0,0,0,0.75)", color: "#fff" }}>
            {images.length} photos
          </span>
        )}
      </button>
      {activeImage !== null && images[activeImage] && (
        <FullScreenImage
          src={images[activeImage]}
          items={images}
          currentIndex={activeImage}
          onNavigate={setActiveImage}
          onClose={() => setActiveImage(null)}
        />
      )}
    </>
  );
}
