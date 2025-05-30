import { IonIcon } from '@ionic/react';
import { heartOutline, heartSharp, pauseCircle, playCircle } from 'ionicons/icons';
import React, { useEffect } from 'react';
import { SongDefault } from '../../../assets';
import { useSongModalStore } from '@/store/song.store';
import PlaySongItemModal from '../play-song';
import { Track } from '@/entities';
import { dislikeTrack, likeTrack } from '@/api';
import { useLikedSongStore } from '@/store/likedSong.store';
import { usePlaySongStore } from '@/store/playSong.store';

function DisplaySong() {
  const { currentSong, setIsOpenSongModal, currentTrackId, setCurrentTrackId } = useSongModalStore();
  const { likedTrackIdList, setLikedTrackIdList } = useLikedSongStore();
  const { isPlay, setIsPlay } = usePlaySongStore();

  const [isPlaying, setIsPlaying] = React.useState(isPlay); 
  const [song, setCurrentSong] = React.useState<Track>();

  const handlePlayPause = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsPlaying(!isPlaying);
    setIsPlay(!isPlaying);
    // localStorage.setItem('isPlaying', JSON.stringify(!isPlaying));
  };

  const handleHeartClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      let updatedLikedTrackLists = [...likedTrackIdList];
      if (likedTrackIdList.some((id: number) => id === currentSong?.id)) {
        await dislikeTrack(currentSong?.id || 0);
        updatedLikedTrackLists = likedTrackIdList.filter(id => id !== currentSong?.id);
        setLikedTrackIdList(updatedLikedTrackLists);
      } else {
        await likeTrack(currentSong?.id || 0);
        updatedLikedTrackLists = [...likedTrackIdList, currentSong?.id];
        setLikedTrackIdList(updatedLikedTrackLists);
      }
    } catch (error) {
      console.log('Error handling heart click:', error);
    }
  };

  const opnModalCurrentSong = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpenSongModal(true);
    document.getElementById('modalSong')?.style.setProperty('visibility', 'visible');

  };

  useEffect(() => {
    const localSong = localStorage.getItem('currentSong');
    if (localSong) {
      console.log('2');
      const songData = JSON.parse(localSong);
      setCurrentSong(songData);
      setCurrentTrackId(songData.id);
    }
  }, [currentTrackId])

  // useEffect(() => {
  //   setIsPlaying(localStorage.getItem('isPlaying') === 'true' || false);
  // }, [localStorage.getItem('isPlaying')]);

  useEffect(() => {
    console.log('isPlay-display', isPlay);
    
    setIsPlaying(isPlay);
  }, [isPlay]);

  return (
    <div
      className="relative flex justify-between items-center gap-2 py-2 px-4 bg-[#D9D9D9]/45"
      onClick={opnModalCurrentSong}
    >
      <div className="flex items-center gap-3">
        <img
          src={song?.coverImageUrl ||SongDefault}
          alt="album"
          width={70}
          height={70}
          className="absolute rounded-lg top-[-15px] w-[70px] h-[70px] object-cover"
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
          icon={!likedTrackIdList.some(id => id === currentSong?.id) ? heartOutline : heartSharp}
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
      <PlaySongItemModal />
    </div>
  );
}

export default DisplaySong;