import { IonLabel } from "@ionic/react";
import { RoseAlbum } from "../../assets";
import { useHistory } from "react-router";
import { Artist } from "@/entities";

interface IProps {
  artist?: Artist;
  className?: string;
}

const RecommendedArtistCard = ({ artist, className }: IProps) => {
  const history = useHistory();

  const handleClick = () => {
    history.push(`/artist/${artist?.id}`)
  }
  return (
    <div className={`flex flex-col items-center gap-3 ${className}`} onClick={handleClick}>
      <img
        src={artist?.avatarImageUrl || RoseAlbum}
        alt="Artist"
        width={100}
        height={100}
        className="w-[100px] h-[100px] object-cover rounded"
      />
      <IonLabel className="w-[110px] truncate ">{artist?.name}</IonLabel>
    </div>
  )
}

export default RecommendedArtistCard;
