import { IonButton, IonIcon, IonImg, IonLabel } from '@ionic/react'
import { chevronBackOutline, createOutline } from 'ionicons/icons'
import { UserDefault } from '../../assets'
import { Pivot_UserFavouriteTrack } from '../../entities'
import CardSongItem from '../../components/song/card-song'
import EditProfileModal from './components/EditProfile'
import { useEffect, useRef, useState } from 'react'
import { Preferences } from '@capacitor/preferences'
import { useAuthStore } from '@/store/auth.store'
import { getFavoriteTracks } from '@/api'
import { useFollowedArtistStore } from '@/store/followedArtist.store'
import { useLoadingCommonStore } from '@/store/loading.store'

function UserProfile() {
  const { authUser } = useAuthStore();
  const [likedTracks, setLikedTracks] = useState<Pivot_UserFavouriteTrack[]>([]);
  const modalRef = useRef<HTMLIonModalElement>(null);
  const { artists } = useFollowedArtistStore();
  const { setIsLoading } = useLoadingCommonStore();

  const handleOpenModal = () => {
    modalRef.current?.present();
  }
  const handleLogout = async () => {
    await Preferences.remove({ key: "accessToken" })
    localStorage.removeItem("accessToken")
    window.location.href = "/login"
  }

  const getFavoriteTracksData = async () => {
    try {
      setIsLoading(true);
      const res = await getFavoriteTracks();
      setLikedTracks(res);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getFavoriteTracksData();
  }, []);
  return (
    <div className="bg-playlist-image h-full pb-[90px] text-white overflow-y-auto">
      <div className="relative w-full h-100 bg-cover bg-center overflow-hidden rounded-b-[30px]">
        <div className="flex items-center w-full justify-between pt-10 px-4">
          <IonIcon icon={chevronBackOutline} className="text-xl" />
          <IonButton fill='clear' onClick={handleOpenModal} className="relative z-100">
            <IonIcon icon={createOutline} className="text-xl" />
          </IonButton> 
        </div>
        <EditProfileModal ref={modalRef} user={authUser} />
        <IonImg src={authUser?.avatarImageUrl || UserDefault} alt="artist"  className="ml-[-2rem] mr-[-1.5rem] mt-[-5rem] object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 z-100 p-6 flex flex-col gap-4 w-full">
          <div className="text-2xl bold">{authUser?.username || authUser?.fullname}</div>
          <IonLabel>{authUser?.email}</IonLabel>
          <div className="flex items-center gap-4 justify-between">
            <div className="flex flex-col flex-1">
              <IonLabel>Liked Songs</IonLabel>
              <IonLabel>{likedTracks.length || 0}</IonLabel>
            </div>
            <div className="flex flex-col flex-1">
              <IonLabel>Following</IonLabel>
              <IonLabel>{artists.length || 0}</IonLabel>
            </div>
          </div>  
        </div>
      </div>
      {/* <div className="px-[20px] pt-6">
        <IonLabel className="bold text-xl">Mostly</IonLabel>
        <div className="w-full flex flex-col max-h-100 items-start overflow-y-auto gap-2 w-full mt-4">
          {
            Array.from({ length: 10 }).map((_, index) => (
              <div className="w-full flex-1">
                <CardSongItem key={index} />
              </div>
            ))
          }
        </div>
      </div> */}
      <div className="px-[20px] pt-6">
        <IonLabel className="bold text-xl">Liked songs</IonLabel>
        <div className="w-full flex flex-col max-h-100 items-start overflow-y-auto gap-2 w-full mt-4">
          {
            likedTracks?.length === 0 ? (
              <div className="w-full flex-1">
                <p className="text-center text-[#A5A5A5]">No liked songs</p>
              </div>
            )
            : likedTracks?.map((item, index) => (
              <div className="w-full flex-1" key={index} >
                {item?.track && <CardSongItem key={index} song={item?.track} />}
              </div>
            ))
          }
        </div>
      </div>
      <div className="w-full flex justify-center">
        <IonButton shape="round" className="w-40 mt-6" onClick={handleLogout}>Log out</IonButton>
      </div>
    </div>
  )
}

export default UserProfile
