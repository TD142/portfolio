import { useEffect, useRef, useState } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * A muted, looping clip that plays only while it is on screen. With reduced motion the poster
 * stands in for it.
 */
const LoopVideo = ({ src, poster, label, className = "" }) => {
  const ref = useRef(null);
  const [still] = useState(prefersReducedMotion);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  if (still) return <img src={poster} alt={label} className={className} />;
  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
    />
  );
};

export default LoopVideo;
