import { Album, Track } from '@/entities';
import { PlayListDefault } from '../../assets'
import { useCurrentAlbumStore } from '@/store/currentAlbum.store';
import { apiGetAlbumById } from '@/api';
import { useHistory } from 'react-router';
import { useNextSongListStore } from '@/store/nextSongList.store';

interface IPlayListCardItemProps {
  data: Album;
}

function AlbumCard({data}: IPlayListCardItemProps) {
  const { setCurrentAlbum } = useCurrentAlbumStore();
  const history = useHistory();
  const { setNextSongList } = useNextSongListStore();

  const handleClick = async () => {
    try {
      const albumRes = await apiGetAlbumById(Number(data?.id));
      setCurrentAlbum(albumRes);
      setNextSongList(albumRes.tracks as Track[]);
      history.push(`/album/${data?.id}`)
    } catch (error) {
      console.log("Error fetching album data:", error);
    }
  }
  return (
    <div className="flex flex-col gap-2 w-[208px] flex-shrink-0" onClick={handleClick}>
      <img
        src={data?.coverImageUrl || PlayListDefault}
        alt="album"
        width={208}
        height={208}
        className="w-[208px] h-[208px] object-cover rounded-lg"
      />
      <div className="pl-2">
        <p className="text-lg">{data?.title}</p>
        <p className="text-sm text-[#a5a5a5] w-full truncate">
          {data?.artist?.name}
        </p>
      </div>
    </div>
  )
}

export default AlbumCard
