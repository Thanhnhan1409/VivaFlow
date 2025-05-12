import { IonAvatar, IonLabel } from "@ionic/react";
import { RoseAlbum } from "../../assets";
import { useHistory } from "react-router";
import { Artist } from "@/entities";
const data = {
  id: 1,
  name: "Artist Name",
  image: RoseAlbum,
  songs: [
    { title: "Song 1", artist: "Artist 1" },
    { title: "Song 2", artist: "Artist 2" },
    { title: "Song 3", artist: "Artist 3" },
  ],
}

interface IProps {
  artist?: Artist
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
