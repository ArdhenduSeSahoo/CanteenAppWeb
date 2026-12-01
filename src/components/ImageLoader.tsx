import { useState } from "react";

interface Props {
  src: string;
  alt: string;
  className?: string;
}

export default function ImageLoader({ src, alt, className = "" }: Props) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Skeleton shown until image loads */}
      {!loaded && !error && (
        <div className="absolute inset-0 skeleton" />
      )}

      {/* Fallback on error */}
      {error && (
        <div className="absolute inset-0 bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
          <span className="text-2xl">🍽️</span>
        </div>
      )}

      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
        onLoad={() => setLoaded(true)}
        onError={() => { setError(true); setLoaded(true); }}
        loading="lazy"
      />
    </div>
  );
}
