import { IonAvatar, IonButton, IonIcon, IonLabel, IonContent, IonModal } from '@ionic/react'
import { addOutline, closeOutline, ellipsisHorizontalOutline } from 'ionicons/icons'
import { RoseAlbum } from '../../assets'
import LibraryCard from '../../components/play-list/LibraryCard'
import ArtistCard from '../../components/artist/ArtistCard'
import { useEffect, useRef, useState } from 'react'
import CustomIonInput from '../../components/custom-input'
import './styles.scss'
import { Artist, Playlist } from '@/entities'
import { getFollowedArtists, getMyPlaylists } from '@/api'

function LibraryPage() {
  
  const modal = useRef<HTMLIonModalElement>(null);
  const input = useRef<HTMLIonInputElement>(null);

  function confirm() {
    modal.current?.dismiss(input.current?.value, 'confirm');
    //creat play list
  }

  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [artists, setArtists] = useState<Artist[]>([]);
  const getPlaylistsData = async () => {
    try {
      const [playListsRes, artistsRes ] = await Promise.all([
        getMyPlaylists(),
        getFollowedArtists()
      ]) 
      setPlaylists(playListsRes);
      setArtists(artistsRes);
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    getPlaylistsData();
  }, []);
  return (
    <div className="container bg-image h-full overflow-y-auto library-container">
      <div className="bg-image flex items-center justify-between fixed inset-x-0 top-0 p-4 pt-10 shadow-xl">
        <div className="flex items-center gap-2">
          <IonAvatar class="w-[36px] h-auto">
            <img src={RoseAlbum} alt="user" />
          </IonAvatar>
          <IonLabel class="text-xl bold">Your library</IonLabel>
        </div>
        <div className="flex items-center gap-2">
          <IonIcon className="text-xl" icon={ellipsisHorizontalOutline} />
          <IonButton id="open-modal" fill="clear">
            <IonIcon className="text-2xl" icon={addOutline} />
          </IonButton>
        </div>
      </div>
      <div className="mt-[116px]">
        <div className="mt-2">
          <IonLabel className="text-lg font-semibold">Playlists</IonLabel>
          <div className="flex flex-col gap-3 mt-4">
            {
              playlists?.map((item) => (
                <LibraryCard
                  key={item.id}
                  id={item.id}
                  title={item.name}
                  subTitle={playlists.length + ' songs'}
                  imgUrl={item.coverImageUrl || RoseAlbum}
                />
              ))
            }
          </div>
        </div>
        <div className="my-2">
          <IonLabel className="text-lg font-semibold">Artists</IonLabel>
          <div className="flex flex-col gap-2 mt-4">
            {
              artists?.length === 0 ? <div className="text-center text-gray-500">No artists found</div>
              : artists?.map((artist, index) => (
                <ArtistCard key={index} artist={artist}/>
              ))
            }
          </div>
        </div>
      </div>
      <IonModal ref={modal} trigger="open-modal">
        <IonContent>
          <div className="ion-padding bg-image h-full w-full text-white flex justify-center items-center gap-2 flex-col">
            <IonLabel className="text-xl bold">Give your playlist a name</IonLabel>
            <CustomIonInput />
            <IonButton  className="w-1/3 mt-4" onClick={confirm} color="primary" shape="round">
              Create
            </IonButton>
          </div>
          <IonIcon icon={closeOutline} className="absolute text-white top-14 right-4 text-2xl" onClick={() => modal.current?.dismiss()} />
        </IonContent>
      </IonModal>
    </div>
  )
}

export default LibraryPage
