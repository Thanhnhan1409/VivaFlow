import { IonIcon, IonItem, IonLabel, IonList, IonModal } from '@ionic/react'
import React, { useState } from 'react'
import { ellipsisHorizontalOutline } from 'ionicons/icons';
import { RoseAlbum } from '../../../assets';
import { useSongModalStore } from '@/store/song.store'; 

// interface IProps {
//   goToPlaySong?: (id: string) => void
// }

function DisplayItem() {
  return (
    <div className="flex gap-2 items-center">
      <img
        src={RoseAlbum}
        alt=""
        width={50}
        height={50}
        className="object-cover w-[50px] h-[50px] overflow-hidden rounded"
      />
      <div className="flex flex-col items-start justify-center w-3/4">
        <div className="truncate w-full">There's Nothing Holdin' Me Back</div>
        <div className="text-sm text-grey">
          Artist
        </div>
      </div>
    </div>
  )
}

function CardSongItem() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  // const [isOpenSongPlayer, setIsOpenSongPlayer] = useState<boolean>(false);

  const {isOpenSongModal, setIsOpenSongModal} = useSongModalStore()

  const actionButtons = [
    {
      text: 
      <div className="py-2">
        <DisplayItem />
      </div>,
      action: "delete",
    },
    {
      text: 
      <div className="flex gap-2 items-center">
        <IonIcon icon={ellipsisHorizontalOutline} />
        <span>Add to Liked Songs</span>
      </div>,
      action: "share",
    },
    {
      text:
      <div className="flex gap-2 items-center">
        <IonIcon icon={ellipsisHorizontalOutline} />
        <span>Add to playlist</span>
      </div>,
      action: "cancel",
    },
  ];

  const handleOpenModel = () => {
    if(!isOpenSongModal) {
      setIsOpenSongModal(true);
    }
  }
  return (
    <div className="py-2 flex items-center justify-between text-white rounded-lg" onClick={handleOpenModel}>
      {/* {isOpenSongPlayer && (<PlaySongItemModal isOpen={isOpenSongPlayer} onClose={handleCloseModal} />)} */}
      <DisplayItem />
      <div>
        <IonIcon
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(true);
          }} icon={ellipsisHorizontalOutline}
        />
        <IonModal
          isOpen={isOpen}
          onDidDismiss={() => setIsOpen(false)}
          breakpoints={[0, 0.5, 1]}
          initialBreakpoint={0.5}
          className="custom-modal"
        >
          <IonList>
            {actionButtons.map((btn, index) => (
              <IonItem
                key={index}
                button
                className={`${index === 0 ? 'mt-8' : ''}`}
                onClick={() => {
                  console.log(`Bạn chọn: ${btn.action}`);
                  setIsOpen(false);
                }}
              >
                <IonLabel>{btn.text}</IonLabel>
              </IonItem>
            ))}
          </IonList>
        </IonModal>
      </div>
    </div>
  )
}

export default CardSongItem;
