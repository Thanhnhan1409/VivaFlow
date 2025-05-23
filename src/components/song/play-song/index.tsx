import React from 'react'
import './style.scss'
import Song_Cover from '../../../assets/images/rose_album.jpg'
import { IonContent, IonIcon, IonModal } from '@ionic/react'
import {
  chevronBackOutline,
  ellipsisHorizontalOutline,
  heartOutline
} from 'ionicons/icons'
import CardSongItem from '../card-song'
import { Swiper, SwiperSlide } from 'swiper/react'
import { useSongModalStore } from '@/store/song.store'; 
import AudioPlayer from '@/components/audio'
interface IPlaySongItemModal {
  isPlaying: boolean
  setIsPlaying: (isPlaying: boolean) => void
}

function PlaySongItemModal({isPlaying, setIsPlaying}: IPlaySongItemModal) {
  // const [isScrolled, ] = React.useState<boolean>(false);
  const modalContentRef = React.useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = React.useState<number>(0);

  const { currentSong, currentLyrics } = useSongModalStore();
  const onCloseModal = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    // setIsOpenSongModal(!isOpenSongModal);
    document.getElementById('modalSong')?.style.setProperty('visibility', 'hidden');
  }

  return (
    <IonModal id="modalSong" isOpen={true} className="bg-[#D9D9D9]/30 rounded-t-3xl -z-10">
      <IonContent>
        <div
          className="play-song-header flex justify-between mb-4 z-10 pt-12 w-full fixed top-0 left-0 right-0 px-4 pb-3 transition-all duration-300 text-white"
        >
          <IonIcon
            className="text-lg cursor-pointer"
            icon={chevronBackOutline}
            onClick={onCloseModal}
          />
          <span className="text-lg font-bold text-center">
            {currentSlide === 0 ? currentSong?.title : currentSlide === 1 ?  'Related Songs' : 'Lyrics'}
          </span>
          <IonIcon className="text-lg cursor-pointer" icon={ellipsisHorizontalOutline} />
        </div>
        <Swiper
          loop={false}
          autoplay={false}
          scrollbar={false}
          onSlideChange={(slide) => setCurrentSlide(slide.activeIndex)}
          className="bg-image"
        >
          <SwiperSlide className="overflow-hidden">
            <div ref={modalContentRef} id="song-container" className="container overflow-hidden bg-image h-[100vh] flex flex-col gap-6 p-4">
              <div className="w-full flex justify-center pt-25">
                <img className="w-full rounded-lg" src={Song_Cover} alt="song" />
              </div>
              <div className="w-full flex items-center justify-between">
                <div className="flex flex-col items-start justify-center">
                  <p className="text-lg font-bold">{currentSong.title}</p>
                  <p className="text-[#a5a5a5]">{currentSong.artistNames}</p>
                </div>
                <IonIcon className="text-2xl" icon={heartOutline} />
              </div>
              <div className="relative z-100 w-full h-[30px]">
                <AudioPlayer
                  audioUrl={currentSong?.previewAudioUrl}
                  isPlaying={isPlaying}
                  setIsPlaying={setIsPlaying}
                />
                {/* <audio className="relative z-100 w-full h-[30px]" src={currentSong?.previewAudioUrl} /> */}
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-image flex flex-col gap-1 w-full bg-image h-full px-4 py-25 related-songs">
            {
              Array.from({ length: 10 }).map((_, index) => (
                <CardSongItem key={index} song={currentSong}/>
              ))
            }
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-image h-[100vh] w-full py-25 px-4">
              {currentLyrics?.content.split('\n').map((line, index) => (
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
