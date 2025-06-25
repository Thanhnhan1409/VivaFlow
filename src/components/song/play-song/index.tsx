import { useEffect, useRef, useState } from 'react'
import './style.scss'
import {SongDefault} from '@/assets'
import { IonContent, IonIcon, IonModal } from '@ionic/react'
import {
  chevronBackOutline,
  heartOutline,
  heartSharp
} from 'ionicons/icons'
import CardSongItem from '../card-song'
import { Swiper, SwiperSlide } from 'swiper/react'
import { useSongModalStore } from '@/store/song.store'; 
import AudioPlayer from '@/components/audio'
import { apiGetLyricsById, apiGetTrackById, apiTrackListenToTrack, dislikeTrack, getRecommendationTracks, getTracksByConditions, likeTrack } from '@/api'
import { useLikedSongStore } from '@/store/likedSong.store'
import { useRecentlyTracksStore } from '@/store/recentlyTrack.store'
import { useRecommendationSystemStore } from '@/store/recommendationSystem.store'
import { Track } from '@/entities'
import { useAuthStore } from '@/store/auth.store'
import { useNextSongListStore } from '@/store/nextSongList.store'
import { useHistory } from 'react-router'
import { getTrackUrl } from '@/utils'
import { Swiper as SwiperClass } from 'swiper/types';

function PlaySongItemModal() {
  // const [isScrolled, ] = useState<boolean>(false);
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  const { signedIn } = useAuthStore();
  const {setCurrentSong, setCurrentLyrics} = useSongModalStore();
  const { setRecentlyTracks, setListenedTracks } = useRecentlyTracksStore();
  const { likedTrackIdList, setLikedTrackIdList } = useLikedSongStore();
  const { listenedTracks, recentlyTracks } = useRecentlyTracksStore();
  const { currentSong, currentLyrics, currentTrackId } = useSongModalStore();
  const { setRecommendedTracks, recommendedTracks } = useRecommendationSystemStore();
  const { nextSongList, setNextSongList } = useNextSongListStore();

  const [relatedSongs, setRelatedSongs] = useState<Track[]>([]);
  const param = useHistory();
  const [location, setLocation] = useState<string>(param.location.pathname);
  const swiperRef = useRef<SwiperClass | null>(null);

  const onCloseModal = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    document.getElementById('modalSong')?.style.setProperty('visibility', 'hidden');
    swiperRef.current?.slideTo(0);
  }

  const handleHeartClick = async (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      if (likedTrackIdList.some(id => id === currentSong?.id)) {
        await dislikeTrack(currentSong?.id || 0);
        const updatedLikedTrackLists = likedTrackIdList.filter(id => id !== currentSong?.id);
        setLikedTrackIdList(updatedLikedTrackLists);
      } else {
        await likeTrack(currentSong?.id || 0);
        const updatedLikedTrackLists = [...likedTrackIdList, currentSong?.id];
        setLikedTrackIdList(updatedLikedTrackLists);
      }
    } catch (error) {
      console.log('Error handling heart click:', error);
    }
  };

  const getRecommendList = async () => {
    try {
      if (location.startsWith('/album') || location.startsWith('/playlist') || location.startsWith('/artist')) return;
      setRelatedSongs(recommendedTracks);
      if((nextSongList.length < 0 || listenedTracks === 5)) {
        const { result } = await getRecommendationTracks(recentlyTracks.slice(0,5));
        const suggestedTracksRes = await getTracksByConditions({
          spotifyIds: result,
        });
        setNextSongList(suggestedTracksRes.data as Track[]);
        setRecommendedTracks(suggestedTracksRes.data as Track[]);
        setRelatedSongs(suggestedTracksRes.data as Track[]);
      }
    } catch (error) {
      console.log('Error fetching recommended tracks:', error);
    }
  }

  useEffect(() => {
    getRecommendList();
  }, [listenedTracks]);

  useEffect(() => {
    setRelatedSongs(nextSongList);
  }, [nextSongList]);

  const handleChangeSong = async (id: number) => {
    setListenedTracks();
    console.log('hhhhh');
    
    try {
      if(!Boolean(id) || !signedIn()) return;
      const [trackRes, lyricRes] = await Promise.all([
        apiGetTrackById(id),
        apiGetLyricsById(id),
        apiTrackListenToTrack(id)
      ])
      setRecentlyTracks(trackRes.spotifyTrackId || '');
      if (trackRes.id) localStorage.setItem('currentSong', JSON.stringify(trackRes));
      setCurrentSong(trackRes);
      setCurrentLyrics(lyricRes);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    console.log(3);
    
    handleChangeSong(currentTrackId);
  }, [currentTrackId]);

  useEffect(() => {
    setLocation(param.location.pathname);
  }, [param.location.pathname]);

  return (
    <IonModal id="modalSong" isOpen={true} className="bg-[#D9D9D9]/30 rounded-t-3xl -z-10">
      <IonContent>
        <div
          className="play-song-header flex justify-between mb-4 z-10 pt-16 w-full fixed top-0 left-0 right-0 px-4 pb-3 transition-all duration-300 text-white"
        >
          <IonIcon
            className="text-xl cursor-pointer px-2 min-w-[36px]"
            icon={chevronBackOutline}
            onClick={onCloseModal}
          />
          <span className="text-lg font-bold text-center">
            {currentSlide === 0 ? currentSong?.title : currentSlide === 1 ?  'Related Songs' : 'Lyrics'}
          </span>
          <span />
        </div>
        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          loop={false}
          autoplay={false}
          scrollbar={false}
          touchStartPreventDefault={false}
          allowTouchMove={true} 
          onSlideChange={(slide) => setCurrentSlide(slide.activeIndex)}
          className="bg-image"
        >
          <SwiperSlide className="overflow-hidden">
            <div className="container overflow-hidden bg-image h-[100vh] flex flex-col gap-6 p-4">
              <div className="w-full flex justify-center pt-31">
                <img className="w-full rounded-lg object-cover" src={currentSong?.coverImageUrl || SongDefault} alt="song" />
              </div>
              <div className="w-full flex items-center justify-between">
                <div className="flex flex-col items-start justify-center max-w-3/4">
                  <p className="text-lg font-bold text-start">{currentSong?.title}</p>
                  <p className="text-[#a5a5a5] text-start">{currentSong?.artistNames}</p>
                </div>
                <IonIcon
                  icon={!likedTrackIdList.some(id => id === currentSong?.id) ? heartOutline : heartSharp}
                  className="text-3xl cursor-pointer text-white"
                  onClick={(e: any) => handleHeartClick(e)}
                />
              </div>
              <div className="relative z-100 w-full h-[30px]">
                <AudioPlayer
                  audioUrl={getTrackUrl(currentSong?.fullUrl, currentSong?.previewAudioUrl)}
                  // isPlaying={isPlaying}
                  // setIsPlaying={setIsPlaying}
                />
                {/* <audio className="relative z-100 w-full h-[30px]" src={currentSong?.previewAudioUrl} /> */}
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="h-[100vh] bg-image flex flex-col gap-1 w-full bg-image h-full px-4 py-25 related-songs mt-6">
            {
              relatedSongs.map((track) => (
                <CardSongItem key={track.id} song={track} />
              ))
            }
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-image h-[100vh] w-full py-25 px-4 overflow-y-auto mt-6">
              {!currentLyrics? (<p className="text-white text-lg font-bold text-center">No lyrics available</p>)
              : currentLyrics?.content.split('\n').map((line, index) => (
                <div key={index} className="text-white text-lg font-bold pb-4 text-start">
                  {line}
                </div>
              ))}
            </div>
          </SwiperSlide>
        </Swiper>
      </IonContent>
    </IonModal>
  ) 
}

export default PlaySongItemModal;
