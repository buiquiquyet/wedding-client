import { useEffect, useRef, useState } from "react";
import YouTube, { type YouTubeProps } from "react-youtube";
import { Music2 } from "lucide-react";
import { motion } from "framer-motion";

const YOUTUBE_VIDEO_ID = "_MWEapW4PaE";

type MusicPlayerProps = {
  autoPlay?: boolean;
};

export default function MusicPlayer({ autoPlay = false }: MusicPlayerProps) {
  const playerRef = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const onReady: YouTubeProps["onReady"] = (event) => {
    playerRef.current = event.target;
    setIsReady(true);

    if (autoPlay) {
      event.target.playVideo();
    }
  };

  const onStateChange: YouTubeProps["onStateChange"] = (event) => {
    setIsPlaying(event.data === 1);
  };

  useEffect(() => {
    if (!isReady || !playerRef.current) return;

    if (autoPlay) {
      playerRef.current.playVideo();
    }
  }, [autoPlay, isReady]);

  const toggleMusic = () => {
    const player = playerRef.current;
    if (!player || !isReady) return;

    if (isPlaying) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  };

  return (
    <>
      <div
        className="fixed pointer-events-none overflow-hidden"
        style={{
          width: 200,
          height: 200,
          left: -9999,
          top: 0,
        }}
      >
        <YouTube
          videoId={YOUTUBE_VIDEO_ID}
          onReady={onReady}
          onStateChange={onStateChange}
          opts={{
            height: "200",
            width: "200",
            playerVars: {
              autoplay: 0,
              controls: 0,
              loop: 1,
              playlist: YOUTUBE_VIDEO_ID,
              playsinline: 1,
            },
          }}
        />
      </div>

      <motion.button
        type="button"
        onClick={toggleMusic}
        className="fixed bottom-5 right-5 z-[999999] flex h-12 w-12 items-center justify-center rounded-full bg-[#46563A] text-white shadow-lg"
        whileTap={{ scale: 0.9 }}
        aria-label={isPlaying ? "Tắt nhạc" : "Bật nhạc"}
      >
        <motion.div
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={
            isPlaying
              ? { duration: 3, repeat: Infinity, ease: "linear" }
              : { duration: 0.3 }
          }
        >
          <Music2 size={22} />
        </motion.div>
      </motion.button>
    </>
  );
}
