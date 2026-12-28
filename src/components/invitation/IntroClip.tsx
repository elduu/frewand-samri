import { useEffect, useRef, type RefObject } from "react";

interface IntroClipProps {
  src: string;
  videoRef: RefObject<HTMLVideoElement | null>;
  /** True from the moment the doors start to open until the clip is over. */
  playing: boolean;
  finished: boolean;
  onDone: () => void;
}

/** Longest wait (ms) for the clip to start before moving on without it. */
const START_TIMEOUT = 6000;

/** Film behind the invitation text. Guests are never stuck: errors and slow networks skip it. */
export function IntroClip({ src, videoRef, playing, finished, onDone }: IntroClipProps) {
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const video = videoRef.current;
    if (!playing || !video) return;
    const done = () => onDoneRef.current();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || video.error) {
      done();
      return;
    }
    const timer = setTimeout(() => {
      if (video.currentTime === 0) done();
    }, START_TIMEOUT);
    video.play().catch((error: DOMException) => {
      if (error.name !== "AbortError") done();
    });
    return () => {
      clearTimeout(timer);
      video.pause();
    };
  }, [playing, videoRef]);

  return (
    <div
      inert={finished}
      className={`absolute inset-0 overflow-hidden bg-[#efe3d2] transition-opacity duration-1000 ${
        finished ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <video
        ref={videoRef}
        src={src}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
        onEnded={onDone}
        className="h-full w-full object-cover"
      />
      {/* Shade that keeps the words readable over any footage */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgb(20_16_10/0.55),rgb(20_16_10/0.16)_80%)]" />
    </div>
  );
}
