import { IonIcon, IonLabel } from '@ionic/react'
import { SongDefault } from '../../assets'
import { playCircle } from 'ionicons/icons'
import { Track } from '@/entities'
import { apiGetLyricsById, apiGetTrackById, apiTrackListenToTrack } from '@/api'
import { useSongModalStore } from '@/store/song.store'

interface IProps {
  track: Track
}

function RecommendationCard({track}: IProps) {
  const {setCurrentTrackId, setCurrentSong} = useSongModalStore();
  
  const handleClick = async () => {
    // try {
    //   const [trackRes, lyricRes] = await Promise.all([
    //     apiGetTrackById(track?.id || -1),
    //     apiGetLyricsById(track?.id || -1),
    //     apiTrackListenToTrack(track?.id || -1)
    //   ])
    //   setCurrentSong(trackRes);
    //   set
    //   setCurrentLyrics(lyricRes);
    // } catch (error) {
      //   console.error(error);
      // }
    setCurrentSong(track);
    localStorage.setItem('currentSong', JSON.stringify(track));
    setCurrentTrackId(track.id);
  }
  return (
    <div className="relative w-24" onClick={handleClick}>
      <img src={track?.coverImageUrl || SongDefault} className="w-22 h-22 rounded-xl object-cover" />
      <div>
        <IonIcon icon={playCircle} color="primary" className="absolute top-15 right-2 text-xl" />
        <div className="flex flex-col justify-center mt-2 w-full min-w-24">
          <IonLabel className="truncate">{track.title}</IonLabel>
          <IonLabel className="text-sm text-[#9b9b9b] truncate">{track.artistNames}</IonLabel>
        </div>
      </div>
    </div>
  )
}

export default RecommendationCard;
