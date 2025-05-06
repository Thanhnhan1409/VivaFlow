import { useEffect, useState } from 'react'
import './style.scss'
import { IonLabel, IonSegment, IonSegmentButton, IonSegmentContent, IonSegmentView } from '@ionic/react';
import PlayListCardItem from '../../components/play-list/CardItem'
import CardSongItem from '../../components/song/card-song'
import RecommendationCard from '../../components/song/RecommendationCard'
import CustomSearchInput from '../../components/custom-input/CustomSearchInput';
import ResultList from '../../components/song/ResultList';
import { getMe } from '@/api';
// import { useHistory } from 'react-router'

// enum SegmentEnum {
//   Artist = "artist",
//   Album = "album",
//   Track = "track",
// }

const labelItems = [ 'Top 50', 'Artists', 'Albums', 'Postcards' ]

function HomePage() {
  // const [segment, setSegment] = useState<string>('default')
  // const handleSegmentChange = (e: CustomEvent) => {
  //   const value = e.detail.value;
  //   console.log('Segment changed to:', value);
  //   setSegment(value);
  //   // Thêm logic xử lý tại đây
  // };
  const data = [
    'Amsterdam',
    'Buenos Aires',
    'Cairo',
    'Geneva',
    'Hong Kong',
    'Istanbul',
    'London',
    'Madrid',
    'New York',
    'Panama City',
  ];
  const [results] = useState([...data]);

  const [focused, setFocused] = useState(false);
  return (
    <div className="container bg-home-image home-container relative">
      {/* <CardSongItem /> */}
      <div className="flex flex-col gap-2">
        <p className="text-xl font-bold">Welcome back!</p>
        <p className="text-sm text-[#A5A5A5]">What do you feel like today?</p>
      </div>
      <div className={`absolute left-0 right-0 transition-all duration-500 px-2 z-30 ${
          focused ? 'top-10' : 'top-[155px] -translate-y-1/2'
        }`}
      >
        <CustomSearchInput
          placeholder="Search for songs"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      </div>
      {/* List result search */}
      <ResultList isShow={focused} results={results} />
      <div className="flex flex-col gap-2 items-start my-4 mt-18">
        <IonLabel>Recommendation stations</IonLabel>
        <div className="flex items-start overflow-x-auto gap-2 w-full flex-nowrap pt-4">
          {
            Array.from({ length: 10 }).map((_, index) => (
              <RecommendationCard key={index} />
            ))
          }
        </div>
      </div>
      <div>
        <IonSegment scrollable={true} value="Artists">
          {
            labelItems.map((item, index) => (
              <IonSegmentButton key={index} value={item} contentId={item}>
                <IonLabel className="text-white">{item}</IonLabel>
              </IonSegmentButton>
            ))
          }
        </IonSegment>
        <IonSegmentView className="mt-4">
          {
            labelItems.map((item, index) => (
              <IonSegmentContent key={index} id={item}>
                <div className="flex flex-col">
                  {
                    Array.from({ length: 40 }).map((_, index) => (
                      <CardSongItem key={index} />
                    ))
                  }
                </div>
              </IonSegmentContent>
            ))
          }
        </IonSegmentView>
      </div>
      
      <div className="mt-4">
        <div className="text-lg font-semibold my-4">Your Playlist</div>
        <div className="flex gap-4 items-start overflow-x-auto w-full flex-nowrap pt-2 mb-20">
          {
            Array.from({ length: 10 }).map((_, index) => (
              <PlayListCardItem key={index} />
            ))
          }
        </div>
      </div>
    </div>
  ) 
}

export default HomePage
