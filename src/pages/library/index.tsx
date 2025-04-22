import { IonAvatar, IonButton, IonIcon, IonLabel, IonButtons, IonContent, IonHeader, IonInput, IonItem, IonModal, IonTitle, IonToolbar, IonList } from '@ionic/react'
import { addOutline, closeOutline, ellipsisHorizontalOutline } from 'ionicons/icons'
import { RoseAlbum } from '../../assets'
import LibraryCard from '../../components/play-list/LibraryCard'
import ArtitsCard from '../../components/artist/ArtistCard'
import { useRef, useState } from 'react'
import { OverlayEventDetail } from '@ionic/react/dist/types/components/react-component-lib/interfaces'
import CustomIonInput from '../../components/custom-input'
import './styles.scss'

function LibraryPage() {
  
  const modal = useRef<HTMLIonModalElement>(null);
  const input = useRef<HTMLIonInputElement>(null);

  function confirm() {
    modal.current?.dismiss(input.current?.value, 'confirm');
    //creat play list
  }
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
          <div className="flex flex-col gap-2 mt-4">
            {
              Array.from({ length: 3 }, (_, index) => (
                <LibraryCard key={index} />
              ))
            }
          </div>
        </div>
        <div className="mt-2">
          <IonLabel className="text-lg font-semibold">Artists</IonLabel>
          <div className="flex flex-col gap-2 mt-4">
            {
              Array.from({ length: 3 }, (_, index) => (
                <ArtitsCard key={index} />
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
            <IonButton  className="w-1/3 mt-2" onClick={confirm} color="primary">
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
