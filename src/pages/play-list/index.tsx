import { IonIcon, IonLabel, IonModal, IonRadio, IonText } from '@ionic/react'
import { PlayListDefault } from '../../assets'  
import { add, chevronBackOutline, ellipsisHorizontalOutline, pauseCircle, playCircle } from 'ionicons/icons'
import CardSongItem from '../../components/song/card-song'
import './style.scss'
import { useHistory, useParams } from 'react-router'
import React, { useEffect, useRef, useState } from 'react'
import { getAllTracks, getTracksByConditions, searchTracksByLyrics } from '@/api';
import { Playlist, Track } from '@/entities';
import CustomSearchInput from '@/components/custom-input/CustomSearchInput'
import { debounce } from 'lodash'
import ResultList from '@/components/song/ResultList'
import { useRecommendationSystemStore } from '@/store/recommendationSystem.store'
import { useCurrentPlayListStore } from '@/store/currentPlayList.store'
import { usePlaySongStore } from '@/store/playSong.store'
import { useSongModalStore } from '@/store/song.store'
import { useNextSongListStore } from '@/store/nextSongList.store'

function PlayListPage() {
  const history = useHistory();

  const { currentPlayListWithTracks, currentPlayList } = useCurrentPlayListStore();
  const { recommendedTracks } = useRecommendationSystemStore();
  const { isPlay, setIsPlay } = usePlaySongStore();
  const { setCurrentSong, setCurrentTrackId } = useSongModalStore()
  const { setNextSongList } = useNextSongListStore();

  const [pagination, setPagination] = useState({
    pageNumber: 1,
    pageSize: 20
  });
  const [data, setData] = React.useState<Playlist>(currentPlayList);
  const [playlistTracks, setPlaylistTracks] = useState<Track[]>(currentPlayListWithTracks);
  const { id } = useParams<{ id: string }>();
  const [searchType, setSearchType] = useState<string>('name');
  const [searchText, setSearchText] = useState<string>('');
  const searchRef = useRef<HTMLDivElement | null>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isChoose, setIsChoose] = React.useState(false);

  const [searchList, setSearchList] = useState<Track[]>([]);

  const goBack = () => {
    history.goBack();
  }

  // const initData = async () => {
  //   try {
  //     if (type === 'playlist') {
  //       const tracksRes = await getTracksByPlayListWithForeign(Number(id));
  //       setData(tracksRes);
  //       let trackLists: Track[] = [];
  //       tracksRes.playlist_track_links?.forEach((link: Pivot_PlaylistTrackLink) => {
  //         if(link.track && !trackLists.some((track) => track.id === link.track?.id)) {
  //           trackLists.push(link.track);
  //         }
  //       })
  //       setPlaylistTracks(trackLists);
  //       setCurrentPlayListWithTracks(trackLists);
  //     } else {
  //       const res = await apiGetAlbumById(Number(id));
  //       setData(res);
  //     }
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }

  const getTracksData = async () => {
    try {
      const trackRes = await getAllTracks(searchText, pagination.pageNumber, pagination.pageSize);
      const filterList = (trackRes.data as Track[]).filter((track: Track) => {
        return !currentPlayListWithTracks.some((item) => item.id === track.id);
      });
      setSearchList(filterList as Track[])
    } catch (error) {
      console.log(error);
    }
  }
  const getTracksByLyrics = async () => {
    try {
      const { result } = await searchTracksByLyrics(searchText);
      const tracksRes = await getTracksByConditions({
        spotifyIds: result,
      });
      const filterList = (tracksRes.data as Track[]).filter((track: Track) => {
        return !currentPlayListWithTracks.some((item) => item.id === track.id);
      });
      setSearchList(filterList as Track[]);
    } catch (error) {
      console.log(error);
    }
  }

  const changeType = (e: React.PointerEvent<HTMLDivElement>, type: string) => {
    e.stopPropagation();
    setSearchType(type);
    setIsOpen(true);
  }

  
  const handlePlayOrPause = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsChoose(true);
    if (playlistTracks?.length > 0) {
      if(!isChoose) {
        localStorage.setItem('currentSong', JSON.stringify(playlistTracks[0]));
        setCurrentSong(playlistTracks[0]);
        setCurrentTrackId(playlistTracks[0].id || -1);
        // setIsPlaying(true);
        setIsPlay(true);
      } else {
        setIsPlay(!isPlay);
        // setIsPlaying(!isPlaying);
      }
    }
  }

  useEffect(() => {
    setPlaylistTracks(currentPlayListWithTracks);
    
  }, [currentPlayListWithTracks]);

  useEffect(() => {
    setData(currentPlayList);
  }, [currentPlayList.id])

  useEffect(() => {
    if(isOpen) {
        if(searchType === 'name') {
        getTracksData();
      } else {
        getTracksByLyrics();
      }
    }
  }, [isOpen, searchText, pagination.pageNumber, pagination.pageSize]);

  useEffect(() => {
    setSearchList(recommendedTracks);
  }, [recommendedTracks.length])

  useEffect(() => {
    setPlaylistTracks(currentPlayListWithTracks);
    setNextSongList(currentPlayListWithTracks);
  }, [currentPlayListWithTracks.length]);

  return (
    <div className="bg-home-image h-full container pb-[100px]">
      <div className="text-white pt-4 h-full overflow-y-auto">
        <div className="flex items-center justify-between bg-header h-[140px] fixed top-0 left-0 right-0 z-10 px-4 pb-2 pt-8">  
          <IonIcon icon={chevronBackOutline} className="text-xl" onMouseDown={goBack}/>
        </div>
        <div className="mt-30">
          <div className="w-full p-4 flex justify-center">
            <img
              src={data?.coverImageUrl || PlayListDefault}
              className="w-[200px] h-[200px] object-cover rounded-lg"
              alt="Playlist cover"
            />
          </div>
          <div className="mt-2">
            <div>
              <IonText className="text-xl font-bold">
                {data?.name}
              </IonText>
            </div>
          </div>
          <div className="w-full flex items-center justify-between mt-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-4" onMouseDown={handlePlayOrPause}>
              {isPlay && isChoose ? (
                <IonIcon icon={pauseCircle} className="text-4xl cursor-pointer text-white" />
                ) : (
                  <IonIcon icon={playCircle} className="text-4xl cursor-pointer text-white" />
                )}
                <IonLabel className="text-lg">Play</IonLabel>
              </div>
              <div
                className="flex items-center gap-1 cursor-pointer rounded-3xl bg-[#282828] px-3 py-1 active:bg-[#f5f5f5]"
                onMouseDown={() => setIsOpen(true)}
              >
                <IonIcon icon={add} className="text-lg" />
                <IonText className="text-xs">Add</IonText>
              </div>
            </div>
          </div>
          <div className="mt-4 pb-10">
            {
              Boolean(playlistTracks?.length) ?
                (playlistTracks?.map((data) => (
                  <CardSongItem
                    key={data.id}
                    song={data}
                    playlistId={Number(id)}
                  />
                )))
                : <div className="text-gray-400 text-center">Playlist empty</div>
            }
          </div>
        </div>
      </div>
      <IonModal
          isOpen={isOpen}
          onDidDismiss={() => setIsOpen(false)}
          breakpoints={[0, 0.9, 1]}
          initialBreakpoint={0.98}
          className="custom-modal"
        >
          <div className={`absolute left-0 right-0 transition-all duration-500 px-2 z-30 ${
              isOpen ? 'top-10' : 'top-[155px] -translate-y-1/2'
            }`}
          >
            <div className="relative" ref={searchRef}>
              <CustomSearchInput
                placeholder="Search for songs"
                onIonChange={debounce((event: Event) => setSearchText((event.target as HTMLInputElement).value), 300)}
              />
              {isOpen &&
                <div className="search-options-container absolute left-0 right-0 ">
                  <div className="custom-radio-group">
                    <div 
                      className={`custom-radio-option option-lyrics ${searchType === 'lyrics' ? 'selected' : ''}`}
                      onPointerDown={(e:  React.PointerEvent<HTMLDivElement>) => changeType(e, 'lyrics')}
                    >
                      <span className="text-sm">Search by Lyrics</span>
                      <IonRadio 
                        value="lyrics" 
                        className="hidden-radio"
                      />
                    </div>
                    <div 
                      className={`custom-radio-option option-name ${searchType === 'name' ? 'selected' : ''}`}
                      onPointerDown={(e: React.PointerEvent<HTMLDivElement>) => changeType(e, 'name')}
                    >
                      <span className="text-sm">Search by Name</span>
                      <IonRadio 
                        value="name" 
                        className="hidden-radio"
                      />
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
          {/* List result search */}
          <ResultList
            isShow={isOpen}
            resultList={searchList} 
            playListId={Number(id)}
          />
        </IonModal>
    </div>
  )
}

export default PlayListPage
