import CustomSearchInput from '@/components/custom-input/CustomSearchInput';
import { IonButton, IonLabel } from '@ionic/react'
import './style.scss'
import PickArtistCard from './components/PickArtistCard';
import { apiSearchArtistByName, toggleFollowArtist } from '@/api';
import { useEffect, useState } from 'react';
import { Artist } from '@/entities';
import { useHistory } from 'react-router';
import { debounce } from 'lodash';

function PickArtistsPage() {
  const history = useHistory();

  const [artistList, setArtistList] = useState<Artist[]>([]);
  const [pagination, setPagination] = useState({
    pageNumber: 1,
    pageSize: 20
  })
  const [pickedArtists, setPickedArtists] = useState<number[]>([]);
  const [searchText, setSearchText] = useState<string>('');
  
  const handleCardClick = (id: number) => {
    setPickedArtists((prev) => {
      if (prev.includes(id)) {
        return prev.filter((artistId) => artistId !== id);
      } else {
        return [...prev, id];
      }
    })
  }

  const getArtistsData = async () => {
    try {
      const res = await apiSearchArtistByName(searchText, pagination.pageNumber, pagination.pageSize);
      setArtistList(res?.data as Artist[]);
    } catch (error) {
      console.log(error);
    }
  }

  const handlePickDone = async () => {
    try {
      console.log('pickedArtists', pickedArtists);
      await toggleFollowArtist(pickedArtists);
      history.push('/home');
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getArtistsData();
  }, [searchText]);
  return (
    <div className="container bg-playlist-image h-full relative z-100 overflow-y-auto" >
      <IonLabel><h1 className="pt-20 pb-4">Choose 1 or more artirsts you like.</h1></IonLabel>
      <CustomSearchInput
        onIonInput={debounce((event: Event) => setSearchText((event.target as HTMLInputElement).value), 300)}
        placeholder="Search for artists"
      />
      <div className="grid grid-cols-3 gap-4 pt-4">
        {
          artistList?.map((artist, index) => (
            <PickArtistCard key={index} artist={artist} handleClick={handleCardClick} />
          ))
        }
      </div>
      {
        pickedArtists.length && (<div className="fixed bottom-0 w-full text-center left-0 bg-[#000]/20 h-[120px] bg-opacity-60 pt-4">
          <IonButton shape="round" onMouseDown={handlePickDone}>Done</IonButton>
        </div>)
      }
    </div>
  )
}

export default PickArtistsPage;
