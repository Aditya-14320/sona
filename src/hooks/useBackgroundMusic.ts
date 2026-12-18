import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../data/content';
import { RomanticSynth } from '../utils/romanticAudio';

export function useBackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [usingSynth, setUsingSynth] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<RomanticSynth | null>(null);
  const mp3AvailableRef = useRef<boolean | null>(null);
  const pausedForVideoRef = useRef(false);

  // Lazy-check if a real MP3 file exists at public/media/music/our-song.mp3
  const checkMp3Available = useCallback(async () => {
    if (mp3AvailableRef.current !== null) return mp3AvailableRef.current;
    try {
      const res = await fetch(SITE_CONFIG.music.src, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      const ok = res.ok && !contentType.includes('text/html');
      mp3AvailableRef.current = ok;
      return ok;
    } catch {
      mp3AvailableRef.current = false;
      return false;
    }
  }, []);

  const play = useCallback(async () => {
    try {
      const hasMp3 = await checkMp3Available();
      if (hasMp3) {
        if (!audioRef.current) {
          const audio = new Audio(SITE_CONFIG.music.src);
          audio.loop = true;
          audio.volume = 0.52;
          audioRef.current = audio;
        }
        await audioRef.current.play();
        setUsingSynth(false);
        setIsPlaying(true);
      } else {
        if (!synthRef.current) {
          synthRef.current = new RomanticSynth();
        }
        await synthRef.current.start();
        setUsingSynth(true);
        setIsPlaying(true);
      }
    } catch {
      // Fallback to synth if audio element fails
      try {
        if (!synthRef.current) {
          synthRef.current = new RomanticSynth();
        }
        await synthRef.current.start();
        setUsingSynth(true);
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  }, [checkMp3Available]);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (synthRef.current) {
      synthRef.current.pause();
    }
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    pausedForVideoRef.current = false;
    if (isPlaying) {
      pause();
    } else {
      void play();
    }
  }, [isPlaying, pause, play]);

  const pauseForVideo = useCallback(() => {
    if (isPlaying) {
      pausedForVideoRef.current = true;
      pause();
    }
  }, [isPlaying, pause]);

  const resumeAfterVideo = useCallback(() => {
    if (pausedForVideoRef.current) {
      pausedForVideoRef.current = false;
      void play();
    }
  }, [play]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (synthRef.current) {
        synthRef.current.destroy();
        synthRef.current = null;
      }
    };
  }, []);

  return {
    isPlaying,
    usingSynth,
    play,
    pause,
    toggle,
    pauseForVideo,
    resumeAfterVideo,
  };
}
