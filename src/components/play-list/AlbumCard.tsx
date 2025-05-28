import { RoseAlbum } from '../../assets'
import { useHistory } from 'react-router';

interface IProps {
  id: number
  title?: string
  subTitle?: string
  imgUrl?: string
}

function AlbumCard({id, title, subTitle = '', imgUrl}: IProps) {
  const history = useHistory();

  const handleClick = () => {
    history.push(`/album/${id}`);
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
        <p className="text-lg">{ title || 'R&B Playlist'}</p>
        <p className="text-sm text-[#a5a5a5]">{subTitle}</p>
      </div>
    </div>
  )
}

export default AlbumCard
