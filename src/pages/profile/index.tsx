import { IonButton, IonIcon, IonImg, IonLabel } from '@ionic/react'
import { chevronBackOutline, createOutline } from 'ionicons/icons'
import { RoseAlbum } from '../../assets'
import { User } from '../../entities'
import CardSongItem from '../../components/song/card-song'
import EditProfileModal from './components/EditProfile'
import { useRef } from 'react'
import { Preferences } from '@capacitor/preferences'

const fakeUser: User = {
  id: 1,
  email: 'example@example.com',
  fullname: 'John Doe',
  avatarImageUrl: RoseAlbum,
  createdAt: null,
  updatedAt: null,
}

function UserProfile() {
  const modalRef = useRef<HTMLIonModalElement>(null);
  const handleOpenModal = () => {
    modalRef.current?.present();
  }
  const handleLogout = async () => {
    await Preferences.remove({ key: "accessToken" })
    window.location.href = "/login"
  }
  return (
    <div className="bg-playlist-image h-full pb-[100px] text-white overflow-y-auto">
      <div className="relative w-full h-100 bg-cover bg-center overflow-hidden rounded-b-[30px]">
        <div className="flex items-center w-full justify-between pt-10 px-4">
          <IonIcon icon={chevronBackOutline} className="text-xl" />
          <IonButton fill='clear' onClick={handleOpenModal} className="relative z-100">
            <IonIcon icon={createOutline} className="text-xl" />
          </IonButton> 
        </div>
        <EditProfileModal ref={modalRef} user={fakeUser} />
        <IonImg src={RoseAlbum} alt="artist"  className="ml-[-2rem] mr-[-1.5rem] mt-[-5rem]"/>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 z-100 p-6 flex flex-col gap-4 w-full">
          <div className="text-2xl bold">{fakeUser.fullname}</div>
          <IonLabel>{fakeUser.email}</IonLabel>
          <div className="flex items-center gap-4 justify-between">
            <div className="flex flex-col flex-1">
              <IonLabel>Liked</IonLabel>
              <IonLabel>0</IonLabel>
            </div>
            <div className="flex flex-col flex-1">
              <IonLabel>Following</IonLabel>
              <IonLabel>0</IonLabel>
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
        <IonLabel className="bold text-xl">Liked</IonLabel>
        <div className="w-full flex flex-col max-h-100 items-start overflow-y-auto gap-2 w-full mt-4">
          {
            Array.from({ length: 10 }).map((_, index) => (
              <div className="w-full flex-1">
                <CardSongItem key={index} />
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
