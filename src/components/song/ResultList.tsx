import React from 'react'
import CardSongItem from './card-song';
import { Track } from '@/entities';

interface IResultListProps {
  isShow? : boolean;
  resultList: Track[];
  handleClick: () => void;
}
function ResultList(props: IResultListProps) {
  const { isShow, resultList, handleClick } = props;
  return (
    <div onClick={handleClick}>
      <div
        className={`fixed inset-0 bg-image z-10 pt-38 transition-all duration-500 delay-100 ease-in-out
        transform ${isShow ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}
        `}
      >
        <div className="ion-padding">
          {resultList.map((song, index) => (
            <CardSongItem key={index} song={song} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ResultList;
