import { IonButton, IonIcon, IonImg, IonLabel } from '@ionic/react'
import { useEffect, useState } from 'react'
import { RoseAlbum } from '../../assets'
import { chevronBackOutline, ellipsisHorizontalOutline } from 'ionicons/icons'
import PlayListCardItem from '../../components/play-list/CardItem'
import CardSongItem from '../../components/song/card-song'
import { useHistory, useParams } from 'react-router'
import { Artist, Track } from '@/entities'
import { getTracksOfArtist } from '@/api'

function ArtistPage() {
  const history = useHistory();
  const { id } = useParams<{ id: string }>();
  const [artist, setArtist] = useState<Artist>();
  const goBack = () => {
    history.goBack();
  }

  const getTracksOfArtistData = async () => {
    try {
      const res = await getTracksOfArtist(Number(id));
      setArtist(res);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getTracksOfArtistData();
  }, []);

  return (
    <div className="bg-playlist-image h-full pb-[90px] text-white overflow-y-auto">
      <div className="relative w-full h-100 bg-cover bg-center overflow-hidden rounded-b-[30px]">
        <div className="flex items-center w-full justify-between pt-10 px-4 relative z-300">
          <IonIcon icon={chevronBackOutline} className="text-xl" onClick={goBack}/>
          <IonIcon icon={ellipsisHorizontalOutline} className="text-xl" />
        </div>
        <IonImg src={artist?.avatarImageUrl || RoseAlbum} alt="artist"  className="ml-[-2rem] mr-[-1.5rem] mt-[-4rem]"/>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 z-100 p-6 flex flex-col gap-4 w-full">
          <div className="text-2xl bold">{artist?.name}</div>
          <IonLabel>11M Likes</IonLabel>
          <div className="flex items-center gap-4 ion-justify-content-evenly">
            <IonButton shape="round" fill="outline" className="flex-1">Follow</IonButton>
            <IonButton shape="round" type="button" className="text-white flex-1">Play</IonButton>
          </div>  
        </div>
      </div>
      {/*<div className="px-[20px] pt-6">
        <IonLabel>Albums</IonLabel>
        <div className="flex items-start overflow-x-auto gap-4 w-full flex-nowrap py-4">
           <PlayListCardItem />
          <PlayListCardItem />
          <PlayListCardItem /> 
        </div>
      </div>*/}
      <div className="px-[20px] pt-6">
        <IonLabel>Songs</IonLabel>
        <div className="flex flex-col">
          {
            artist?.tracks?.map((song, index) => (
              <CardSongItem key={index} song={song}/>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default ArtistPage
