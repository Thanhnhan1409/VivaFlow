import { IonAvatar, IonLabel } from "@ionic/react";
import { RoseAlbum } from "../../assets";
import { useHistory } from "react-router";
import { Artist } from "@/entities";

interface IProps {
  artist?: Artist;
}

const ArtistCard = ({ artist }: IProps) => {
  const history = useHistory();

  const handleClick = () => {
    history.push(`/artist/${artist?.id}`)
  }
  return (
    <div className="flex items-center gap-3" onClick={handleClick}>
      <IonAvatar className="w-16 h-auto">
        <img
          src={artist?.avatarImageUrl || RoseAlbum}
          alt="Artist"
        />
      </IonAvatar>
      <IonLabel className="text-lg">{artist?.name}</IonLabel>
    </div>
  )
}

export default ArtistCard;
