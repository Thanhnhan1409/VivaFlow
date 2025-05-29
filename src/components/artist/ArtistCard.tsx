import { IonAvatar, IonLabel } from "@ionic/react";
import { RoseAlbum } from "../../assets";
import { useHistory } from "react-router";
import { Artist } from "@/entities";
import { getTracksOfArtist } from "@/api";
import { useCurrentArtistStore } from "@/store/currentArtist.store";

interface IProps {
  artist?: Artist;
}

const ArtistCard = ({ artist }: IProps) => {
  const history = useHistory();
  const { setCurrentArtist } = useCurrentArtistStore();

  const handleClick = async () => {
    try {
      const artistRes = await getTracksOfArtist(Number(artist?.id));
      setCurrentArtist(artistRes);
      history.push(`/artist/${artist?.id}`)
    } catch (error) {
      console.log("Error fetching artist tracks:", error);
    }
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
