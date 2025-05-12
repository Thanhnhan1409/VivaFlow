import { getMyPlaylists } from '@/api'
import { Playlist } from '@/entities'
import { IonContent, IonIcon, IonLabel, IonPage } from '@ionic/react'
import { useEffect, useState } from 'react'

function PlayListPage() {
  const fakeData = {
    name: 'My Playlist',
    image: 'https://example.com/image.jpg',
    songs: [
      { title: 'Song 1', artist: 'Artist 1' },
      { title: 'Song 2', artist: 'Artist 2' },
      { title: 'Song 3', artist: 'Artist 3' },
    ]
  }
  return (
    <IonPage>
      <IonContent className="bg-[#121212] text-white">
        <div>
          <IonIcon name='chevronBackOutline' className="text-2xl" />
          <IonLabel>{fakeData.name}</IonLabel>
          <IonIcon name='searchOutline' className="text-2xl" />
        </div>
      </IonContent> 
    </IonPage>
  )
}

export default PlayListPage
