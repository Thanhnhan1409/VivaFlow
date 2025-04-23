import React from 'react'
import CardSongItem from './card-song';

interface IResultListProps {
  isShow? : boolean;
  results?: any[];
}
function ResultList(props: IResultListProps) {
  const { isShow, results = [] } = props
  return (
    <div>
      <div
        className={`fixed inset-0 bg-image z-10 pt-20 transition-all duration-500 delay-100 ease-in-out
        transform ${isShow ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}
        `}
      >
        <div className="ion-padding">
          {results.map((_, index) => (
            <CardSongItem key={index} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ResultList;
