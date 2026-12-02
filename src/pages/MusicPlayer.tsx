import { useEffect, useRef, useState } from "react";
import { Music2 } from "lucide-react";
import { motion } from "framer-motion";

type MusicPlayerProps = {
  autoPlay?: boolean;
};

export default function MusicPlayer({ autoPlay = false }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playMusic = async () => {
    if (!audioRef.current) return;

    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch (error) {
      console.log("Không thể phát nhạc:", error);
      setIsPlaying(false);
    }
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      await playMusic();
    }
  };

  useEffect(() => {
    if (autoPlay) {
      playMusic();
    }
  }, [autoPlay]);

  return (
    <>
      <audio
        ref={audioRef}
        src="/sounds/wedding-music.mp3"
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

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
              ? {
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }
              : { duration: 0.3 }
          }
        >
          <Music2 size={22} />
        </motion.div>
      </motion.button>
    </>
  );
}
