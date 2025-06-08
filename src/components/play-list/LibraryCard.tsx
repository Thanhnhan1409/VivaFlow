import { getPlaylistDetail, getTracksByPlayListWithForeign } from '@/api';
import { RoseAlbum } from '../../assets'
import { useHistory } from 'react-router';
import { useCurrentPlayListStore } from '@/store/currentPlayList.store';
import { Pivot_PlaylistTrackLink, Track } from '@/entities';
import { useNextSongListStore } from '@/store/nextSongList.store';

interface IProps {
  id: number
  title?: string
  subTitle?: string
  imgUrl?: string
}

function LibraryCard({id, title, subTitle = '', imgUrl}: IProps) {
  const history = useHistory();
  const { setCurrentPlayList, setCurrentPlayListWithTracks } = useCurrentPlayListStore();
  const { setNextSongList } = useNextSongListStore();

  const handleClick = async () => {
    try {
      const playlistRes = await getPlaylistDetail(id);
      setCurrentPlayList(playlistRes);
      const tracksRes = await getTracksByPlayListWithForeign(Number(id));
      let trackLists: Track[] = [];
      tracksRes?.playlist_track_links?.forEach((link: Pivot_PlaylistTrackLink) => {
        if(link.track && !trackLists.some((track) => track.id === link.track?.id)) {
          trackLists.push(link.track);
        }
      })
      setCurrentPlayListWithTracks(trackLists);
      setNextSongList(trackLists);
      history.push(`/playlist/${id}`);
    } catch (error) {
      console.log('Error navigating to playlist:', error);
    }
  }

  return (
    <div className="flex items-center gap-2 flex-shrink-0" onClick={handleClick}>
      <img
        src={imgUrl || RoseAlbum}
        alt="backgound"
        width={70}
        height={70}
        className="w-[70px] h-[70px] object-cover rounded-lg"
      />
      <div>
        <p className="text-lg text-white">{ title || 'R&B Playlist'}</p>
        <p className="text-sm text-[#a5a5a5]">{subTitle}</p>
      </div>
    </div>
  )
}

export default LibraryCard
