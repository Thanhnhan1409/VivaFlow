import { IonAvatar, IonIcon, IonLabel } from "@ionic/react";
import { Artist } from "@/entities";
import { RoseAlbum } from "@/assets";
import { useState } from "react";
import { checkmarkCircle, checkmarkOutline } from "ionicons/icons";

interface IProps {
  artist?: Artist;
  handleClick: (id: number) => void;
}

const PickArtistCard = ({ artist, handleClick }: IProps) => {
  const [isChosen, setIsChosen] = useState<boolean>(false);
  const handleCardClick = () => {
    setIsChosen((prev) => !prev)
    if (artist?.id) {
      handleClick(artist?.id);
    }
  }
  return (
    <div className="flex flex-col items-center gap-1 relative" onClick={handleCardClick}>
      {isChosen && <IonIcon icon={checkmarkCircle} className="absolute text-3xl top-[-5px] right-[20px]" />}
      <IonAvatar className={`w-18 h-auto`}>
        <img
          src={artist?.avatarImageUrl || RoseAlbum}
          alt="Artist"
        />
      </IonAvatar>
      <IonLabel className="text-center">{artist?.name || 'Rose'}</IonLabel>
    </div>
  )
}

export default PickArtistCard;
