import { IonIcon, IonItem, IonLabel, IonList, IonModal } from '@ionic/react'
import React, { useState } from 'react'
import { ellipsisHorizontalOutline } from 'ionicons/icons';
import PlaySongItemModal from '../play-song';
import { RoseAlbum } from '../../../assets';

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
      <div>
        <div>ONLY</div>
        <div className="text-sm text-grey">
          Artist
        </div>
      </div>
    </div>
  )
}

function CardSongItem() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isOpenSongPlayer, setIsOpenSongPlayer] = useState<boolean>(false);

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
  const handleCloseModal = () => {
    setIsOpenSongPlayer(false);
    console.log('close modal');
    // console.log('close modal 2', isOpenSongPlayer);
  }
  return (
    <div className="p-2 flex items-center justify-between bg-[#D9D9D9]/30 rounded-lg" onClick={() => setIsOpenSongPlayer(true)}>
      <DisplayItem />
      {isOpenSongPlayer && <PlaySongItemModal isOpen={isOpenSongPlayer} onClose={handleCloseModal} />}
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
