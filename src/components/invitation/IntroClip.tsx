import { useEffect, useState, type RefObject } from "react";
import introPoster from "@/assets/video/intro-poster.jpg";

interface IntroClipProps {
  src: string;
  videoRef: RefObject<HTMLVideoElement | null>;
  /** The clip played to its end. */
  onEnded: () => void;
}

/** Waits (ms) before loading the clip again after a network problem. */
const RETRY_AFTER = [1000, 3000, 6000];

/**
 * Film behind the invitation text. A photo from the film stays underneath, so guests see the couple
 * even while the clip is loading, or when the phone holds it back.
 */
export function IntroClip({ src, videoRef, onEnded }: IntroClipProps) {
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let retries = 0;
    let timer: ReturnType<typeof setTimeout>;

    // iPhones only start a clip by themselves when it is marked silent in the page itself.
    video.muted = true;
    video.setAttribute("muted", "");

    // In Low Power Mode an iPhone refuses this, and the clip starts with the guest's first tap.
    const play = () => {
      if (video.paused && !video.ended) video.play().catch(() => {});
    };
    const reload = () => {
      video.load();
      play();
    };
    const onError = () => {
      if (retries < RETRY_AFTER.length) timer = setTimeout(reload, RETRY_AFTER[retries++]);
    };
    const onTap = () => (video.error ? reload() : play());
    const onReturn = () => {
      if (!document.hidden) play();
    };

    video.addEventListener("error", onError);
    document.addEventListener("click", onTap);
    document.addEventListener("touchend", onTap);
    document.addEventListener("visibilitychange", onReturn);
    if (video.error) onError();
    else play();
    return () => {
      clearTimeout(timer);
      video.removeEventListener("error", onError);
      document.removeEventListener("click", onTap);
      document.removeEventListener("touchend", onTap);
      document.removeEventListener("visibilitychange", onReturn);
      video.pause();
    };
  }, [src, videoRef]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#8a8577]">
      <img src={introPoster} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <video
        ref={videoRef}
        src={src}
        muted
        autoPlay
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
        onTimeUpdate={(event) => {
          if (event.currentTarget.currentTime > 0) setMoving(true);
        }}
        onEnded={onEnded}
        className={`absolute inset-0 h-full w-full object-cover ${moving ? "opacity-100" : "opacity-0"}`}
      />
      {/* Shade that keeps the words readable over any footage */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgb(20_16_10/0.55),rgb(20_16_10/0.16)_80%)]" />
    </div>
  );
}