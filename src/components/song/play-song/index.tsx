import React from 'react'
import './style.scss'
import Song_Cover from '../../../assets/images/rose_album.jpg'
import { IonIcon, IonModal } from '@ionic/react'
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
// import CardSongItem from '../cardSong'

interface IPlaySongItemModal {
  isOpen?: boolean
  onClose: () => void
  elementRef?: React.Ref<HTMLIonModalElement>
}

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

function PlaySongItemModal({onClose, isOpen}: IPlaySongItemModal) {
  const [isPlay, setIsPlay] = React.useState<boolean>(false);
  const [isScrolled, setIsScrolled] = React.useState<boolean>(false);
  const modalContentRef = React.useRef<HTMLDivElement>(null);

  const togglePlay = () => {
    setIsPlay(!isPlay);
  }

  const onCloseModal = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    onClose();
  }

  React.useEffect(() => {
    const handleScroll = () => {
      if (modalContentRef.current) {
        setIsScrolled(modalContentRef.current.scrollTop > 50);
      }
    };

    const modalElement = modalContentRef.current;
    if (modalElement) {
      modalElement.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (modalElement) {
        modalElement.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  return (
    <IonModal isOpen={isOpen} className="bg-[#D9D9D9]/30 rounded-t-3xl">
      <div ref={modalContentRef} className="container song-container flex flex-col gap-6 p-4">
        <div
          className={`flex justify-between mb-4 mt-10 w-full fixed top-0 left-0 px-4 py-2 transition-all duration-300 ${
            isScrolled ? "bg-black text-white shadow-md" : "bg-transparent text-black"
          }`}
        >
          <IonIcon
            className="text-lg cursor-pointer"
            icon={chevronBackOutline}
            onClick={onCloseModal}
          />
          <span className="text-lg font-bold">You Right</span>
          <IonIcon className="text-lg cursor-pointer" icon={ellipsisHorizontalOutline} />
        </div>
        <div className="w-full flex justify-center pt-20">
          <img className="w-full rounded-lg" src={Song_Cover} alt="song" />
        </div>
        <div className="w-full flex items-center justify-between">
          <div>
            <p className="text-lg font-bold">You Right</p>
            <p className="text-[#a5a5a5]">Doja Cat, The Weeknd</p>
          </div>
          <IonIcon className="text-2xl" icon={heartOutline} />
        </div>
        <ProgressBar
          currentTime={1232}
          duration={123}
          onChangeProgress={(newValue) => {
            console.log(newValue);
            // const newTime = (newValue * (123 || 0)) / 100
            // store.setCurrentTime(newTime)
            // audioRef.current?.fastSeek(newTime)
          }}
        />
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
        <div className="flex flex-col gap-4 mt-10">
          <div>
            Related songs
          </div>
        {
          Array.from({ length: 10 }).map((_, index) => (
            <CardSongItem key={index} />
          ))
        }
      </div>
      </div>
    </IonModal>
  )
}

export default PlaySongItemModal;
