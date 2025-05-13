import CustomSearchInput from '@/components/custom-input/CustomSearchInput';
import { artists } from '@/data/songs'
import { IonLabel } from '@ionic/react'
import './style.scss'
import PickArtistCard from './components/PickArtistCard';

function PickArtistsPage() {

  const handleCardClick = (id: number) => {
    console.log(id);
  }
  return (
    <div className="container bg-playlist-image h-full relative z-100" >
      <IonLabel><h1 className="pt-20 pb-4">Choose 3 or more artirsts you like.</h1></IonLabel>
      <CustomSearchInput
        placeholder="Search for songs"
      />
      <div className="grid grid-cols-3 gap-4 pt-4">
        {
          artists?.map((artist, index) => (
            <PickArtistCard key={index} artist={artist} handleClick={handleCardClick} />
          ))
        }
      </div>
    </div>
  )
}

export default PickArtistsPage
