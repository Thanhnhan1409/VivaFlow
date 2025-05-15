import { Playlist } from '@/entities';
import { RoseAlbum } from '../../assets'

interface IPlayListCardItemProps {
  playList: Playlist
  handleClick: (id: number) => void;
}

function PlayListCardItem({playList, handleClick}: IPlayListCardItemProps) {
  return (
    <div className="flex flex-col gap-2 w-[208px] flex-shrink-0" onClick={() => handleClick(playList.id)}>
      <img
        src={playList?.coverImageUrl || RoseAlbum}
        alt="album"
        width={208}
        height={208}
        className="w-[208px] h-[208px] object-cover rounded-lg"
      />
      <div className="pl-2">
        <p className="text-lg">{playList?.name}</p>
        <p className="text-sm text-[#a5a5a5] w-full truncate">{playList?.description}</p>
      </div>
    </div>
  )
}

export default PlayListCardItem
