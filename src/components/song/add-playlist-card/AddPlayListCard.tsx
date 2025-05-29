import { IonIcon} from '@ionic/react'
import { useState } from 'react'
import { addOutline, checkmarkCircleOutline } from 'ionicons/icons';
import { SongDefault } from '@/assets';
import { Track } from '@/entities';
import { addTrackToPlaylist } from '@/api';
import './style.scss';
import { useCurrentPlayListStore } from '@/store/currentPlayList.store';

interface ICardSongItemProps {
  song: Track;
  playlistId?: number;
}

function DisplayItem({song}: ICardSongItemProps) {
  return (
    <div className="flex gap-2 items-center max-w-full w-fit">
      <img
        src={song?.coverImageUrl || SongDefault}
        alt=""
        width={50}
        height={50}
        className="object-cover w-[50px] h-[50px] overflow-hidden rounded"
      />
      <div className="flex flex-col items-start justify-center max-w-3/4">
        <div className="truncate w-full text-start">{song?.title}</div>
        <div className="truncate w-full text-sm text-grey text-start">
          {song?.artistNames}
        </div>
      </div>
    </div>
  )
}

function AddPlayListCard({song, playlistId = -1}: ICardSongItemProps) {
  const [successTracks, setSuccessTracks] = useState<number[]>([]);
  const { addItemToCurrentPlayListWithTracks } = useCurrentPlayListStore();

  const addToPlayList = async () => {
    try {
      await addTrackToPlaylist({
        trackId: song?.id || -1,
        playlistId: playlistId
      });
      setSuccessTracks(prev => [...prev, song?.id || -1]);
      addItemToCurrentPlayListWithTracks(song);
    } catch (error) {
      console.log('Error adding song to playlist:', error);
    }
  }


  return (
    <div className={`py-2 flex items-center justify-between text-white rounded-lg ${successTracks.some(id => id === song?.id) && 'fade-out'}`} >
      <DisplayItem song={song} />
      <div onClick={addToPlayList}>
        <IonIcon
          icon={successTracks.some(id => id === song?.id)? checkmarkCircleOutline :addOutline}
          className={`text-2xl ${successTracks.some(id => id === song?.id) ? 'text-green-500' : 'text-white'}`}
        />
      </div>
    </div>
  )
}

export default AddPlayListCard;
