import { IonIcon } from '@ionic/react';
import { heartOutline, pauseCircle, playCircle } from 'ionicons/icons';
import React, { useEffect } from 'react';
import { RoseAlbum } from '../../../assets';
import { useSongModalStore } from '@/store/song.store';
import PlaySongItemModal from '../play-song';
import { Track } from '@/entities';

function DisplaySong() {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const { currentSong, setIsOpenSongModal } = useSongModalStore();
  const [song, setCurrentSong] = React.useState<Track>();

  const handlePlayPause = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsPlaying(!isPlaying);
  };

  const handleHeartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const opnModalCurrentSong = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpenSongModal(true);
    document.getElementById('modalSong')?.style.setProperty('visibility', 'visible');

  };

  useEffect(() => {
    const localSong = localStorage.getItem('currentSong');
    if (localSong) {
      const songData = JSON.parse(localSong);
      setCurrentSong(songData);
    }
  }, [currentSong])

  return (
    <div
      className="relative flex justify-between items-center gap-2 py-2 px-4 bg-[#D9D9D9]/45"
      onClick={opnModalCurrentSong}
    >
      <div className="flex items-center gap-3">
        <img
          src={RoseAlbum}
          alt="album"
          width={70}
          height={70}
          className="absolute rounded-lg top-[-15px] w-[70px] h-[70px]"
        />
        <div className="flex flex-col pl-20 text-white">
          <div className="flex flex-col text-white">
            <span className="truncate max-w-[160px] font-bold">
              {song?.title || 'Blueming'}
            </span>
            <span className="truncate max-w-[160px]">
              {song?.artistNames || 'IU'}
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <IonIcon
          icon={heartOutline}
          className="text-3xl cursor-pointer text-white"
          onClick={handleHeartClick}
        />
        <div className="flex items-center" onClick={handlePlayPause}>
          {isPlaying ? (
            <IonIcon icon={pauseCircle} className="text-3xl cursor-pointer text-white" />
          ) : (
            <IonIcon icon={playCircle} className="text-3xl cursor-pointer text-white" />
          )}
        </div>
      </div>
      <PlaySongItemModal isPlaying={isPlaying} setIsPlaying={setIsPlaying} />
    </div>
  );
}

export default DisplaySong;