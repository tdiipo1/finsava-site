import s from "./site.module.css";

/**
 * The hills at sunrise behind the home page and the top of every other page.
 * Brightened from "Fog over Forest on Hills", pexels.com/photo/17757076. Its own sun is taken out, so the page can move one.
 * public/scene/ridge.webp marks what stands in front of the sun; the ridge crosses at 45% of the picture's height.
 */
export default function ScenePhoto({ className = "", front = false, lazy = false, name }: { className?: string; front?: boolean; lazy?: boolean; name?: string }) {
  return (
    <img
      className={`${front ? s.scenefront : ""} ${className}`} data-a={name} alt="" width={2880} height={1920} loading={lazy ? "lazy" : undefined}
      src="/scene/sunrise-2880.webp" srcSet="/scene/sunrise-1600.webp 1600w, /scene/sunrise-2880.webp 2880w" sizes="(max-width: 760px) 800px, 100vw"
    />
  );
}
