import { IonButton, IonIcon, IonImg, IonLabel } from '@ionic/react'
import { useEffect, useState } from 'react'
import { chevronBackOutline, pauseCircle, playCircle } from 'ionicons/icons'
import CardSongItem from '../../components/song/card-song'
import { useHistory, useParams } from 'react-router'
import { Artist } from '@/entities'
import { toggleFollowArtist } from '@/api'
import { useFollowedArtistStore } from '@/store/followedArtist.store'
import { useCurrentArtistStore } from '@/store/currentArtist.store'
import { useSongModalStore } from '@/store/song.store'
import { usePlaySongStore } from '@/store/playSong.store'
import AlbumCard from '@/components/play-list/AlbumCard'

function ArtistPage() {
  const history = useHistory();
  const { id } = useParams<{ id: string }>();
  const [artist, setArtist] = useState<Artist>();

  const { currentArtist, currentAlbumsWithArtist } = useCurrentArtistStore();
  const { setCurrentSong, setCurrentTrackId } = useSongModalStore()
  const { isPlay, setIsPlay } = usePlaySongStore();
  const {artists: followedArtists, setArtists: setFollowedArtists} = useFollowedArtistStore();
  const [isChoose, setIsChoose] = useState(false);

  const goBack = () => {
    history.goBack();
  }

  const handlePlayOrPause = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsChoose(true);
    if ( artist?.tracks && artist.tracks.length > 0) {
      if(!isChoose) {
        localStorage.setItem('currentSong', JSON.stringify(artist.tracks[0]));
        setCurrentSong(artist.tracks[0]);
        setCurrentTrackId(artist.tracks[0].id || -1);
        setIsPlay(true);
      } else {
        setIsPlay(!isPlay);
      }
    }
  }

  const handleFollow = async () => {
    try {
      await toggleFollowArtist([Number(id)]);
      let updatedFollowedArtists = [...followedArtists];
      if( followedArtists.some(artist => artist.id === Number(id))) {
        // Unfollow the artist
        updatedFollowedArtists = followedArtists.filter(artist => artist.id !== Number(id));
        setFollowedArtists(updatedFollowedArtists);
      } else {
        artist?.id && (updatedFollowedArtists = [...followedArtists, artist]);
        setFollowedArtists(updatedFollowedArtists);
      }
    } catch (error) {
      console.error('Error following artist:', error);
    }
  }

  useEffect(() => {
    setArtist(currentArtist);
  }, [currentArtist.id]);

  return (
    <div className="bg-playlist-image h-full pb-[90px] text-white overflow-y-auto">
      <div className="relative w-full h-100 bg-cover bg-center overflow-hidden rounded-b-[30px]">
        <div className="flex items-center w-full justify-between pt-10 px-4 relative z-300">
          <IonIcon icon={chevronBackOutline} className="text-xl" onClick={goBack}/>
          {/* <IonIcon icon={ellipsisHorizontalOutline} className="text-xl" /> */}
        </div>
        <IonImg src={artist?.avatarImageUrl || ''} alt="artist"  className="ml-[-2rem] mr-[-1.5rem] mt-[-4rem]"/>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 z-100 p-6 flex flex-col gap-4 w-full">
          <div className="text-2xl bold">{artist?.name}</div>
          <IonLabel>{(Math.random() * 10).toFixed(2)} M Likes</IonLabel>
          <div className="flex items-center gap-4 ion-justify-content-evenly">
            <IonButton
              shape="round"
              className="flex-1"
              onClick={handleFollow}
            >{followedArtists.some(artist => artist.id === Number(id))? 'Unfollow' : 'Follow'}
            </IonButton>
            <IonButton shape="round" fill="outline" type="button" className="text-white flex-1">Play</IonButton>
          </div>  
        </div>
      </div>
      <div className="px-[20px] pt-6">
        <div className="text-lg font-semibold my-2">Albums</div>
        <div className={`flex gap-4 items-start overflow-x-auto w-full flex-nowrap pt-2 mb-2`}>
          {
            currentAlbumsWithArtist?.map((album) => (
              <AlbumCard key={album.id} data={album}/>
            ))
          }
        </div>
        <div className="flex items-center justify-between my-2 w-full">
          <IonLabel className="text-lg font-semibold">Songs</IonLabel>
          <div className="flex items-center gap-4" onMouseDown={handlePlayOrPause}>
          {isPlay && isChoose ? (
            <IonIcon icon={pauseCircle} className="text-4xl cursor-pointer text-white" />
            ) : (
              <IonIcon icon={playCircle} className="text-4xl cursor-pointer text-white" />
            )}
          </div>
        </div>
        <div className="flex flex-col">
          {
            artist?.tracks?.length === 0 ? (
              <div className="text-center text-gray-500">No songs found</div>
            ) :
            artist?.tracks?.map((song) => (
              <CardSongItem key={song.id} song={song}/>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default ArtistPage
