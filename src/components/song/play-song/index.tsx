import React from 'react'
import './style.scss'
import Song_Cover from '../../../assets/images/rose_album.jpg'
import { IonContent, IonIcon, IonModal } from '@ionic/react'
import {
  chevronBackOutline,
  ellipsisHorizontalOutline,
  heartOutline,
  pauseCircle,
  playCircle,
  playSkipBack,
  playSkipForward,
  reload,
  shuffle
} from 'ionicons/icons'
import { getPercent, seconds_to_mm_ss } from '../../../utils'
import CardSongItem from '../card-song'
import { Swiper, SwiperSlide } from 'swiper/react'
import { useSongModalStore } from '@/store/song.store'; 
// interface IPlaySongItemModal {
//   isOpen?: boolean
//   onClose: () => void
//   elementRef?: React.Ref<HTMLIonModalElement>
// }

const ProgressBar = ({
  currentTime,
  duration,
  onChangeProgress,
  mini
}: {
  currentTime: number
  duration: number
  onChangeProgress: (newProgress: number) => void
  mini?: boolean
}) => {
  const seekBarRef = React.useRef<HTMLDivElement>(null)

  const handleSeekBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const offset = e.nativeEvent.offsetX
    const width = e.currentTarget.clientWidth
    const _percent = getPercent(offset, width)
    onChangeProgress(_percent)
  }

  return (
    <div className="w-full" style={{ paddingBlock: mini ? '0' : '1rem' }}>
      <div
        className="__seek-bar min-w-full bg-gray-700 h-[6px] rounded-3xl cursor-pointer"
        onClick={handleSeekBarClick}
        ref={seekBarRef}
      >
        <div
          className="w-0 h-full rounded-3xl bg-ongakool"
          style={{
            width:
              currentTime && duration
                ? `${getPercent(currentTime, duration)}%`
                : '0%'
          }}
        ></div>
      </div>
      <div className="w-full text-xs flex justify-between py-2">
        <span>{seconds_to_mm_ss(currentTime)}</span>
        <span>{seconds_to_mm_ss(duration)}</span>
      </div>
    </div>
  )
}

function PlaySongItemModal() {
  const [isPlay, setIsPlay] = React.useState<boolean>(false);
  // const [isScrolled, ] = React.useState<boolean>(false);
  const modalContentRef = React.useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = React.useState<number>(0);

  const { isOpenSongModal, setIsOpenSongModal, currentSong, currentLyrics } = useSongModalStore();

  const togglePlay = () => {
    setIsPlay(!isPlay);
  }

  const onCloseModal = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    setIsOpenSongModal(!isOpenSongModal);
  }

  React.useEffect(() => {
    if (!isOpenSongModal) return;
    // const handleScroll = () => {
    //   if (modalContentRef.current) {
    //     setIsScrolled(modalContentRef.current.scrollTop > 50);
    //     console.log("Current ScrollTop:", modalContentRef.current.scrollTop);
    //   }
    // };

    // const modalElement = modalContentRef.current;
    // if (modalElement) {
    //   modalElement.addEventListener("scroll", handleScroll);
    // }

    // window.onscroll = () => {
    //   console.log("Window scroll:", window.scrollY);
    // };

    // return () => {
    //   if (modalElement) {
    //     modalElement.removeEventListener("scroll", handleScroll);
    //   }
    // };
    // const modal = document.getElementById("song-container") || modalContentRef.current;
    // const modal = document.getElementById("song-container"); 

  // if (!modal) {
  //   console.log("Không tìm thấy phần tử cuộn!");
  //   return;
  // }

  // const handleScroll = () => {
  //   const scrollTop = modal.scrollTop;
  //   console.log("Scrolled! Current scrollTop:", scrollTop);

  //   // Cập nhật trạng thái khi scrollTop > 50
  //   setIsScrolled(scrollTop > 50);
  // };

  // // Thêm sự kiện lắng nghe scroll
  // modal.addEventListener("scroll", handleScroll);

  // // Cleanup event khi unmount
  // return () => modal.removeEventListener("scroll", handleScroll);
  }, [isOpenSongModal]);

  return (
    <IonModal isOpen={isOpenSongModal} className="bg-[#D9D9D9]/30 rounded-t-3xl">
      <IonContent>
        <div
          className="play-song-header flex justify-between mb-4 z-10 pt-12 w-full fixed top-0 left-0 right-0 px-4 pb-3 transition-all duration-300 text-white"
        >
          <IonIcon
            className="text-lg cursor-pointer"
            icon={chevronBackOutline}
            onClick={onCloseModal}
          />
          <span className="text-lg font-bold">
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
              {/* <ProgressBar
                currentTime={1232}
                duration={123}
                onChangeProgress={(newValue) => {
                  console.log(newValue);
                  // const newTime = (newValue * (123 || 0)) / 100
                  // store.setCurrentTime(newTime)
                  // audioRef.current?.fastSeek(newTime)
                }}
              /> */}
              <div className="relative z-100 w-full h-[30px]">
                <audio className="relative z-100 w-full h-[30px]" src={currentSong?.previewAudioUrl} />
              </div>
              <div className="flex items-center justify-between">
                <IonIcon icon={shuffle} className="text-2xl" />
                <div className="flex items-center justify-between gap-8" onClick={togglePlay}>
                  <IonIcon icon={playSkipBack} className="text-4xl"/>
                  {isPlay ? (
                    <IonIcon icon={pauseCircle} className="text-4xl" />
                  ) : (
                    <IonIcon icon={playCircle} className="text-4xl" />
                  )}
                  <IonIcon icon={playSkipForward} className="text-4xl" />
                </div>
                <IonIcon icon={reload} className="text-2xl" />
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-image flex flex-col gap-1 w-full bg-image h-full px-4 py-25 related-songs">
              {/* <div className="text-white text-lg font-bold pb-8 text-start">
                Related songs
              </div> */}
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
