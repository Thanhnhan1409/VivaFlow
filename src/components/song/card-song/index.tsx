import { IonIcon, IonItem, IonLabel, IonList, IonModal } from '@ionic/react'
import React, { useState } from 'react'
import { ellipsisHorizontalOutline } from 'ionicons/icons';
import { RoseAlbum } from '../../../assets';
import { useSongModalStore } from '@/store/song.store'; 
import { Track } from '@/entities';
import { apiGetLyricsById, apiGetTrackById, apiTrackListenToTrack, dislikeTrack, likeTrack } from '@/api';
import { useLikedSongStore } from '@/store/likedSong.store';
import { useRecentlyTracksStore } from '@/store/recentlyTrack.store';

interface ICardSongItemProps {
  song?: Track;
}

function DisplayItem({song}: ICardSongItemProps) {
  return (
    <div className="flex gap-2 items-center max-w-full w-fit">
      <img
        src={RoseAlbum}
        alt=""
        width={50}
        height={50}
        className="object-cover w-[50px] h-[50px] overflow-hidden rounded"
      />
      <div className="flex flex-col items-start justify-center max-w-3/4">
        <div className="truncate w-full text-start">{song?.title}</div>
        <div className="truncate w-full text-sm text-grey text-start">
          {song?.artistNames}
        </div>
      </div>
    </div>
  )
}

function CardSongItem({song}: ICardSongItemProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const { likedTrackIdList, setLikedTrackIdList } = useLikedSongStore();
  const {setCurrentSong, setCurrentLyrics} = useSongModalStore();
  const { setRecentlyTracks, setListenedTracks } = useRecentlyTracksStore();

  const handleHeartClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      setListenedTracks();
      setRecentlyTracks(song?.spotifyTrackId || '');
      let updatedLikedTrackLists = [...likedTrackIdList];
      if (likedTrackIdList.some((id: number) => id === song?.id)) {
        await dislikeTrack(song?.id || 0);
        updatedLikedTrackLists = likedTrackIdList.filter(id => id !== song?.id);
        setLikedTrackIdList(updatedLikedTrackLists);
      } else {
        await likeTrack(song?.id || 0);
        song?.id && (updatedLikedTrackLists = [...likedTrackIdList, song?.id]);
        setLikedTrackIdList(updatedLikedTrackLists);
      }
    } catch (error) {
      console.log('Error handling heart click:', error);
    }
  };
  const actionButtons = [
    {
      text: 
      <div className="py-2">
        <DisplayItem song={song} />
      </div>,
      action: "delete",
    },
    {
      text: 
      <div className="flex gap-2 items-center" onClick={handleHeartClick}>
        <IonIcon icon={ellipsisHorizontalOutline}/>
        <span>{!likedTrackIdList.some((id: number) => id === song?.id) ? 'Add to liked list': 'Remove to liked list'}</span>
      </div>,
      action: "share",
    },
    {
      text:
      <div className="flex gap-2 items-center">
        <IonIcon icon={ellipsisHorizontalOutline} />
        <span>Add to playlist</span>
      </div>,
      action: "cancel",
    },
  ];

  const handleOpenModel = async (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.stopPropagation();
    // if(!isOpenSongModal) {
    //   setIsOpenSongModal(true);
    //   document.getElementById('modalSong')?.style.setProperty('visibility', 'visible');
    // }
    if(isOpen) return;

    try {
      const [trackRes, lyricRes] = await Promise.all([
        apiGetTrackById(song?.id || -1),
        apiGetLyricsById(song?.id || -1),
        apiTrackListenToTrack(song?.id || -1)
      ])
      localStorage.setItem('currentSong', JSON.stringify(trackRes));
      setCurrentSong(trackRes);
      setCurrentLyrics(lyricRes);
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <div className="py-2 flex items-center justify-between text-white rounded-lg" onMouseDown={(e) => handleOpenModel(e)}>
      <DisplayItem song={song} />
      <div>
        <IonIcon
          onMouseDown={(e) => {
            e.stopPropagation();
            e.preventDefault();
            setIsOpen(true);
          }}
          icon={ellipsisHorizontalOutline}
        />
        <IonModal
          isOpen={isOpen}
          onDidDismiss={() => setIsOpen(false)}
          breakpoints={[0, 0.5, 1]}
          initialBreakpoint={0.5}
          className="custom-modal"
        >
          <IonList>
            {actionButtons.map((btn, index) => (
              <IonItem
                key={index}
                button
                className={`${index === 0 ? 'mt-8' : ''}`}
                onClick={() => {
                  console.log(`Bạn chọn: ${btn.action}`);
                  setIsOpen(false);
                }}
              >
                <IonLabel>{btn.text}</IonLabel>
              </IonItem>
            ))}
          </IonList>
        </IonModal>
      </div>
    </div>
  )
}

export default CardSongItem;
