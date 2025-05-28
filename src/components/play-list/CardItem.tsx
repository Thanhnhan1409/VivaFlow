import { Album, Playlist } from '@/entities';
import { PlayListDefault } from '../../assets'

interface IPlayListCardItemProps {
  data: Playlist | Album;
  handleClick: (id: number) => void;
}

function PlayListCardItem({data, handleClick}: IPlayListCardItemProps) {
  return (
    <div className="flex flex-col gap-2 w-[208px] flex-shrink-0" onClick={() => handleClick(data.id)}>
      <img
        src={data?.coverImageUrl || PlayListDefault}
        alt="album"
        width={208}
        height={208}
        className="w-[208px] h-[208px] object-cover rounded-lg"
      />
      <div className="pl-2">
        <p className="text-lg">{(data as Playlist).name || (data as Album).title}</p>
        <p className="text-sm text-[#a5a5a5] w-full truncate">
          {(data as Playlist).description || (data as Album)?.artist?.name}
        </p>
      </div>
    </div>
  )
}

export default PlayListCardItem
