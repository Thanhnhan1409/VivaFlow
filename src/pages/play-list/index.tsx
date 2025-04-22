import { IonAvatar, IonIcon, IonImg, IonLabel, IonText } from '@ionic/react'
import { RoseAlbum } from '../../assets'  
import { add, chevronBackOutline, playCircle, search, shareSocialOutline } from 'ionicons/icons'
import CardSongItem from '../../components/song/card-song'
import CustomIonInput from '../../components/custom-input'
import './style.scss'
import { OverlayEventDetail } from '@ionic/react/dist/types/components/react-component-lib/interfaces'
import { useRef, useState } from 'react'

function PlayListPage() {
  const fakeData = {
    name: 'My Playlist',
    image: RoseAlbum,
    songs: [
      { title: 'Song 1', artist: 'Artist 1' },
      { title: 'Song 2', artist: 'Artist 2' },
      { title: 'Song 3', artist: 'Artist 3' },
    ]
  }
  
  return (
    <div className="bg-home-image h-full container pb-[100px]">
      <div className="bg-[#121212] text-white bg-home-image pt-4 h-full overflow-y-auto">
        <div className="flex items-center bg-header h-[120px] fixed top-0 left-0 right-0 z-10 px-4 pb-2 pt-8">  
          <IonIcon icon={chevronBackOutline} className="text-xl" />
          <div className="relative pl-10">
            <IonIcon 
              icon={search} 
              className="absolute z-10 top-1/2 left-14 text-[#A5A5A5] transform -translate-y-1/2" 
            />
            <CustomIonInput placeholder="Search for songs" className="pl-10" />
          </div>
          {/* <IonSearchbar color={'dark'} value="Value" className="ion-search"></IonSearchbar> */}
        </div>
        <div className="mt-25">
          <div className="w-full p-4 flex justify-center">
            <IonImg
              src={fakeData.image}
              className="w-[200px] h-[200px] object-cover rounded-lg"
              alt="Playlist cover"
            />
          </div>
          <div>
            <div>
              <IonText className="text-xl font-bold">{fakeData.name}</IonText>
              <div className="flex items-center gap-2 mt-2">
                <IonAvatar className="w-[30px] h-[30px] object-cover rounded-lg">
                  <IonImg src={fakeData.image} />
                </IonAvatar>
                <IonLabel className="text-xs">User name</IonLabel>
              </div>
            </div>
          </div>
          <div className="w-full flex items-center justify-between mt-4">
            <div className="flex items-center gap-4">
              <IonIcon icon={playCircle} color="primary" className="text-4xl" />
              <div className="flex items-center gap-1 cursor-pointer rounded-3xl bg-[#282828] px-3 py-1 active:bg-[#f5f5f5] ">
                <IonIcon icon={add} className="text-lg" />
                <IonText className="text-xs">Add</IonText>
              </div>
            </div>
            <IonIcon icon={shareSocialOutline} className="text-2xl" />
          </div>
          <div className="mt-4 pb-10">
            {
              fakeData.songs.map((_, index) => (
                <CardSongItem
                  key={index}
                />
              ))
            }
            {
              fakeData.songs.map((_, index) => (
                <CardSongItem
                  key={index}
                />
              ))
            }
            {
              fakeData.songs.map((_, index) => (
                <CardSongItem
                  key={index}
                />
              ))
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlayListPage
