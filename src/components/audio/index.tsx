import React, { useState, useEffect, useRef } from 'react';
import { IonIcon, IonRange } from '@ionic/react'; // Import IonRange
import { pauseCircle, playCircle, playSkipBack, playSkipForward, reload, shuffle } from 'ionicons/icons';
import { useSongModalStore } from '@/store/song.store';

interface IAudioPlayerProps {
  audioUrl?: string;
  isPlaying: boolean;
  setIsPlaying: (isPlaying: boolean) => void;
}

const AudioPlayer: React.FC<IAudioPlayerProps> = ({audioUrl, isPlaying, setIsPlaying}: IAudioPlayerProps) => {
  const [audio] = useState(new Audio(audioUrl));
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const {currentSong} = useSongModalStore();

  const audioRef = useRef(audio);

  useEffect(() => {
    const currentAudio = audioRef.current;

    const setAudioData = () => {
      setDuration(currentAudio.duration);
      setCurrentTime(currentAudio.currentTime);
    };

    const setAudioTime = () => {
      setCurrentTime(currentAudio.currentTime);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    currentAudio.addEventListener('loadeddata', setAudioData);
    currentAudio.addEventListener('timeupdate', setAudioTime);
    currentAudio.addEventListener('ended', handleEnded);

    return () => {
      currentAudio.removeEventListener('loadeddata', setAudioData);
      currentAudio.removeEventListener('timeupdate', setAudioTime);
      currentAudio.removeEventListener('ended', handleEnded);
    };
  }, []); 

  const togglePlay = () => {
    if (!isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleProgressChange = (e: CustomEvent) => {
    const newTime = e.detail.value;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };
  useEffect(() => {
    if (!isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
  }, [isPlaying]);

  useEffect(() => {
    if (audioUrl) {
      audioRef.current.src = audioUrl;
      audioRef.current.load();
      if(isPlaying) {
        audioRef.current.play();
      }
    }
  }, [currentSong.id])

  return (
    <div>
      <div className="flex items-center justify-center gap-8" onClick={togglePlay}>
        <IonIcon icon={playSkipBack} className="text-4xl"/>
        {isPlaying ? (
          <IonIcon icon={pauseCircle} className="text-4xl" />
        ) : (
          <IonIcon icon={playCircle} className="text-4xl" />
        )}
        <IonIcon icon={playSkipForward} className="text-4xl" />
      </div>

      {/* Progress Bar */}
      <div style={{ display: 'flex', alignItems: 'center', marginTop: '10px' }}>
        <div style={{ marginRight: '10px' }}>{formatTime(currentTime)}</div>
        <IonRange
          min={0}
          max={duration}
          value={currentTime}
          onIonChange={handleProgressChange}
          debounce={100} // Đợi 100ms trước khi cập nhật giá trị để tránh quá nhiều cập nhật
          style={{ flexGrow: 1 }}
        />
        <div style={{ marginLeft: '10px' }}>{formatTime(duration)}</div>
      </div>
    </div>
  );
};

export default AudioPlayer;