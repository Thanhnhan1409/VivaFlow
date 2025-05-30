import React, { useState, useEffect, useRef } from 'react';
import { IonIcon, IonRange } from '@ionic/react'; // Import IonRange
import { pauseCircle, playCircle, playSkipBack, playSkipForward, reload, repeatOutline, shuffle } from 'ionicons/icons';
import { useSongModalStore } from '@/store/song.store';
import { useRecommendationSystemStore } from '@/store/recommendationSystem.store';
import { useNextSongListStore } from '@/store/nextSongList.store';
import { usePlaySongStore } from '@/store/playSong.store';

interface IAudioPlayerProps {
  audioUrl?: string;
}

const AudioPlayer: React.FC<IAudioPlayerProps> = ({audioUrl}: IAudioPlayerProps) => {
  const { recommendedTracks } = useRecommendationSystemStore();
  const { setCurrentSong, currentTrackId, currentSong, setCurrentTrackId } = useSongModalStore();
  const { nextSongList, setNextSongList } = useNextSongListStore();
  const { isPlay, setIsPlay } = usePlaySongStore();

  const [audio] = useState(new Audio(audioUrl));
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(isPlay);
  const [isRepeat, setIsRepeat] = useState<boolean>(false);


  const audioRef = useRef(audio);
  
  const togglePlay = () => {
    // if (isPlaying) {
    //   console.log('pause');
      
    //   audioRef.current.pause();
    // } else {
    //   console.log('play');

    //   audioRef.current.play();
    // }
    // // localStorage.setItem('isPlaying', JSON.stringify(!isPlay));
    // setIsPlaying(!isPlaying);
    console.log('isPlaying-aduio', isPlaying);
    
    setIsPlay(!isPlaying);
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
    const currentAudio = audioRef.current;

    const setAudioData = () => {
      setDuration(currentAudio.duration);
      setCurrentTime(currentAudio.currentTime);
    };

    const setAudioTime = () => {
      setCurrentTime(currentAudio.currentTime);
    };

    const handleEnded = () => {
      setCurrentTime(0);
      if (!isRepeat) {
        let currentList = [...nextSongList];
        const currentIndex = currentList.findIndex(track => track.id === currentSong.id);
        let nextIndex = currentIndex + 1;
        
        if (nextIndex >= currentList.length) {
          nextIndex = 0;
        }
        
        currentList[nextIndex]?.id &&  localStorage.setItem('currentSong', JSON.stringify(currentList[nextIndex]));
        setCurrentSong(currentList[nextIndex]);
        setIsPlay(true);
        setIsPlaying(true);
        // localStorage.setItem('isPlaying', JSON.stringify(true));
        audioRef.current.src = currentList[nextIndex]?.fullUrl || 'https://p.scdn.co/mp3-preview/a486f197db560b9bd65a165b84fc320d338c0c7f?cid=9782dc6ae1554dd3a7fb7d5411b1446d';
      }
      audioRef.current.load();
      audioRef.current.play();
    };

    currentAudio.addEventListener('loadeddata', setAudioData);
    currentAudio.addEventListener('timeupdate', setAudioTime);
    currentAudio.addEventListener('ended', handleEnded);

    return () => {
      currentAudio.removeEventListener('loadeddata', setAudioData);
      currentAudio.removeEventListener('timeupdate', setAudioTime);
      currentAudio.removeEventListener('ended', handleEnded);
    };
  }, [nextSongList[0]?.id, currentSong?.id]); 

  useEffect(() => {
    console.log('isPlay-aduio-affter', isPlay);
    setIsPlaying(isPlay);
    if (isPlay) {
      audioRef.current.play();
      console.log('pause2');
    } else {
      audioRef.current.pause();
      console.log('play3');
    }
  }, [isPlay]);

  useEffect(() => {
    if (audioUrl) {
      audioRef.current.src = audioUrl;
      audioRef.current.load();
      if(isPlay) {
        audioRef.current.play();
      }
    }
  }, [currentTrackId])
  const changeSong = (number: number) => {
    let currentList = [...nextSongList, ...recommendedTracks];
    const currentIndex = currentList.findIndex(track => track.id === currentSong.id);
    let index = currentIndex + number;

    if (index < 0) {
      index = currentList.length - 1;
    }

    currentList[index]?.id && localStorage.setItem('currentSong', JSON.stringify(currentList[index]));
    setCurrentSong(currentList[index]);
    setCurrentTrackId(currentList[index]?.id);
    audioRef.current.src = currentList[index]?.audioUrl || '';
    audioRef.current.load();
    audioRef.current.play();
    if(number === nextSongList.length) {
      setNextSongList(recommendedTracks)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-evenly">
        <div/>
        <div className="flex items-center justify-center gap-8">
          <IonIcon icon={playSkipBack} className="text-4xl" onClick={() => changeSong(-1)}/>
          {isPlaying ? (
            <IonIcon icon={pauseCircle} className="text-4xl" onClick={togglePlay} />
          ) : (
            <IonIcon icon={playCircle} className="text-4xl" onClick={togglePlay} />
          )}
          <IonIcon icon={playSkipForward} className="text-4xl" onClick={() => changeSong(1)} />
        </div>
        <div className={`flex items-center rounded ${isRepeat && 'bg-[#535151]/70'} p-0.5`} onClick={() => setIsRepeat((prev) => !prev)}> 
          <IonIcon icon={repeatOutline} className="text-[1.5rem]" />
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{ display: 'flex', alignItems: 'center', marginTop: '10px' }}>
        <div style={{ marginRight: '10px' }}>{formatTime(currentTime)}</div>
        <IonRange
          min={0}
          max={duration}
          value={currentTime}
          onIonChange={handleProgressChange}
          debounce={100}
          style={{ flexGrow: 1 }}
        />
        <div style={{ marginLeft: '10px' }}>{formatTime(duration)}</div>
      </div>
    </div>
  );
};

export default AudioPlayer;