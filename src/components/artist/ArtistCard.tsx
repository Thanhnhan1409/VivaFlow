import { IonAvatar, IonLabel } from "@ionic/react";
import { RoseAlbum } from "../../assets";
import { useHistory } from "react-router";
import { Artist } from "@/entities";
import { getAllAlbumsWithArtist, getTracksOfArtist } from "@/api";
import { useCurrentArtistStore } from "@/store/currentArtist.store";
import { useNextSongListStore } from "@/store/nextSongList.store";

interface IProps {
  artist?: Artist;
}

const ArtistCard = ({ artist }: IProps) => {
  const history = useHistory();
  const { setCurrentArtist, setCurrentAlbumsWithArtist } = useCurrentArtistStore();
  const { setNextSongList } = useNextSongListStore();

  const handleClick = async () => {
    try {
      const artistRes = await getTracksOfArtist(Number(artist?.id));
      const albumsRes = await getAllAlbumsWithArtist(Number(artist?.id));
      setCurrentArtist(artistRes);
      setNextSongList(artistRes.tracks || []);
      setCurrentAlbumsWithArtist(albumsRes);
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
