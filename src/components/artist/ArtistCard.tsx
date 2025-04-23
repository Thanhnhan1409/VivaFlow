import { IonAvatar, IonLabel } from "@ionic/react";
import { RoseAlbum } from "../../assets";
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
const ArtistCard = () => {
  return (
    <div className="flex items-center gap-3">
      <IonAvatar className="w-16 h-auto">
        <img
          src={RoseAlbum}
          alt="Artist"
        />
      </IonAvatar>
      <IonLabel className="text-lg">Artist Name</IonLabel>
    </div>
  )
}

export default ArtistCard;
