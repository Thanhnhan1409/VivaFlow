import { IonIcon, IonLabel, IonText } from '@ionic/react'
import { PlayListDefault } from '@/assets'  
import { chevronBackOutline, pauseCircle, playCircle } from 'ionicons/icons'
import CardSongItem from '@/components/song/card-song'
import './style.scss'
import { useHistory } from 'react-router'
import React, { useEffect } from 'react';
import { Album, Track } from '@/entities';
import { useCurrentAlbumStore } from '@/store/currentAlbum.store'
import { useSongModalStore } from '@/store/song.store'
import { usePlaySongStore } from '@/store/playSong.store'

function AlbumPage() {
  const history = useHistory();
  const { setCurrentSong, setCurrentTrackId } = useSongModalStore()
  const { isPlay, setIsPlay } = usePlaySongStore();

  const [data, setData] = React.useState<Album>();
  const { currentAlbum } = useCurrentAlbumStore();
  const [isPlaying, setIsPlaying] = React.useState(isPlay);  
  const [isChoose, setIsChoose] = React.useState(false);

  const goBack = () => {
    history.goBack();
  }

  const handlePlayOrPause = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsChoose(true);
    if (data?.tracks && (data?.tracks as Track[])?.length > 0) {
      if(!isChoose) {
        localStorage.setItem('currentSong', JSON.stringify(data?.tracks?.[0]));
        setCurrentSong(data.tracks[0]);
        setCurrentTrackId(data.tracks[0].id || -1);
        setIsPlaying(true);
        setIsPlay(true);
      } else {
        setIsPlay(!isPlaying);
        setIsPlaying(!isPlaying);
      }
    }
  }

  useEffect(() => {
    setData(currentAlbum);
  }, [currentAlbum.id]);

  useEffect(() => {
    setIsPlaying(isPlay);
  }, [isPlay])

  return (
    <div className="bg-home-image h-full container pb-[100px]">
      <div className="text-white pt-4 h-full overflow-y-auto">
        <div className="flex items-center bg-header h-[140px] fixed top-0 left-0 right-0 z-10 px-4 pb-2 pt-8">  
          <IonIcon icon={chevronBackOutline} className="text-xl" onMouseDown={goBack}/>
        </div>
        <div className="mt-30">
          <div className="w-full p-4 flex justify-center">
            <img
              src={data?.coverImageUrl || PlayListDefault}
              className="w-[200px] h-[200px] object-cover rounded-lg"
              alt="Playlist cover"
            />
          </div>
          <div className="mt-2">
            <div className="flex flex-col gap-2">
              <IonText className="text-2xl font-bold">
                {data?.title}
              </IonText>
              <div>
                <IonLabel className="text-gray-300">{data?.artist?.name}</IonLabel>
              </div>
            </div>
          </div>
          <div className="w-full flex items-center justify-between mt-4">
            <div className="flex items-center gap-4" onMouseDown={handlePlayOrPause}>
            {isPlaying && isChoose ? (
              <IonIcon icon={pauseCircle} className="text-4xl cursor-pointer text-white" />
              ) : (
                <IonIcon icon={playCircle} className="text-4xl cursor-pointer text-white" />
              )}
              <IonLabel className="text-lg">Play</IonLabel>
            </div>
          </div>
          <div className="mt-4 pb-10">
            {
              (data?.tracks as Track[])?.length > 0 ?
              (data?.tracks as Track[])?.map((track) => (
                <CardSongItem
                  key={track.id}
                  song={track}
                />
              ))
              : <div className="text-gray-400 text-center">Album empty</div>
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default AlbumPage
