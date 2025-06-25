import React from 'react'
import CardSongItem from './card-song';
import { Track } from '@/entities';
import AddPlayListCard from './add-playlist-card/AddPlayListCard';

interface IResultListProps {
  isShow? : boolean;
  resultList: Track[];
  handleClick?: () => void;
  playListId?: number;
}
function ResultList(props: IResultListProps) {
  const { isShow, resultList, handleClick, playListId } = props;
  return (
    <div onClick={handleClick}>
      <div
        className={`fixed overflow-hidden inset-0 bg-image z-10 pt-50 pb-20 transition-all duration-500 delay-100 ease-in-out
        transform ${isShow ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}
        `}
      >
        <div className="ion-padding overflow-y-auto h-full">
          { resultList.length > 0 ? resultList.map((song) => {
            if (playListId) {
              return <AddPlayListCard key={song.id} song={song} playlistId={playListId} />
            } 
            return <CardSongItem key={song.id} song={song} />}) :
          (<div className="text-center">No songs found</div>)}
        </div>
      </div>
    </div>
  )
}

export default ResultList;
