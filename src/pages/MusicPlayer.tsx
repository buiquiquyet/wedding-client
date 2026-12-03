import { Disc3, Music } from "lucide-react";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";

export interface MusicPlayerRef {
  play: () => void;
  pause: () => void;
  toggle: () => void;
}

interface MusicPlayerProps {
  audioUrl?: string;
}

const MusicPlayer = forwardRef<MusicPlayerRef, MusicPlayerProps>(
  ({ audioUrl = "/sounds/wedding-music.mp3" }, ref) => {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const play = async () => {
      const audio = audioRef.current;
      if (!audio) return;

      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.warn("Không thể phát nhạc:", error);
        setIsPlaying(false);
      }
    };

    const pause = () => {
      const audio = audioRef.current;
      if (!audio) return;

      audio.pause();
      setIsPlaying(false);
    };

    const toggle = () => {
      if (audioRef.current?.paused) {
        void play();
      } else {
        pause();
      }
    };

    useImperativeHandle(ref, () => ({
      play,
      pause,
      toggle,
    }));

    return (
      <>
        <audio
          ref={audioRef}
          src={audioUrl}
          loop
          preload="auto"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
        />

        <button
          type="button"
          onClick={toggle}
          aria-label={isPlaying ? "Tắt nhạc" : "Bật nhạc"}
          title={isPlaying ? "Tắt nhạc" : "Bật nhạc"}
          className="fixed bottom-5 right-5 z-[100] flex h-12 w-12 items-center justify-center rounded-full border border-[#D8C69D] bg-[#46563A] text-xl text-white shadow-lg transition hover:scale-105"
        >
          {isPlaying ? (
            <Disc3 size={25} strokeWidth={1.5} className="animate-spin" />
          ) : (
            <Music size={24} strokeWidth={1.6} />
          )}
        </button>
      </>
    );
  },
);

MusicPlayer.displayName = "MusicPlayer";

export default MusicPlayer;
