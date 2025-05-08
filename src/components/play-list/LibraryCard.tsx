import React from 'react'
import { RoseAlbum } from '../../assets'
import { useHistory } from 'react-router';

interface IProps {
  id?: string
}

function LibraryCard({id = '1'}: IProps) {
  const history = useHistory();
  const handleClick = () => {
    history.push(`/playlist/${id}`)
  }
  return (
    <div className="flex items-center gap-2 flex-shrink-0" onClick={handleClick}>
      <img
        src={RoseAlbum}
        alt="backgound"
        width={70}
        height={70}
        className="w-[70px] h-[70px] object-cover rounded-lg"
      />
      <div>
        <p className="text-lg">R&B Playlist</p>
        <p className="text-sm text-[#a5a5a5]">4 songs</p>
      </div>
    </div>
  )
}

export default LibraryCard
