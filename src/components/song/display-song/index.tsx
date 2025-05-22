import { IonIcon } from '@ionic/react'
import { heartOutline, pauseCircle, playCircle} from 'ionicons/icons'
import React from 'react'
import { RoseAlbum } from '../../../assets';
import { useSongModalStore } from '@/store/song.store';

function DisplaySong() {
  const [isPlaying, setIsPlaying] = React.useState<boolean>(false);
  const { currentSong, setIsOpenSongModal } = useSongModalStore();
  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  }
  const opnModalCurrentSong = () => {
    setIsOpenSongModal(true);
  }
  return (
    <div className="relative flex justify-between items-center gap-2 py-2 px-4 bg-[#D9D9D9]/45" onClick={opnModalCurrentSong}>
      <div className="flex items-center gap-3">
        <img src={RoseAlbum} alt="album" width={70} height={70} className="absolute rounded-lg top-[-15px] w-[70px] h-[70px]" />
        <div className="flex flex-col pl-20 text-white">
        <div className="flex flex-col text-white">
          <span className="truncate max-w-[160px] font-bold">{currentSong?.title || 'Blueming'}</span>
          <span className="truncate max-w-[160px]">{currentSong?.artistNames || 'IU'}</span>
        </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <IonIcon icon={heartOutline} className="text-3xl cursor-pointer text-white"/>
        <div className="flex items-center" onClick={handlePlayPause}>
          {
            isPlaying? (
              <IonIcon icon={playCircle} className="text-3xl cursor-pointer text-white" />
            ) : (
              <IonIcon icon={pauseCircle} className="text-3xl cursor-pointer text-white" />
            )
          }
        </div>
      </div>
    </div>
  )
}

export default DisplaySong
