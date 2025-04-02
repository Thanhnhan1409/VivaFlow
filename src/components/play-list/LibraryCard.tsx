import React from 'react'
import { RoseAlbum } from '../../assets'

function LibraryCard() {
  return (
    <div className="flex items-center gap-2 flex-shrink-0">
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
