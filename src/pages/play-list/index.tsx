import { IonAvatar, IonIcon, IonImg, IonLabel, IonText } from '@ionic/react'
import { RoseAlbum } from '../../assets'  
import { add, chevronBackOutline, playCircle, shareSocialOutline } from 'ionicons/icons'
import CardSongItem from '../../components/song/card-song'
import './style.scss'
import { useHistory, useParams } from 'react-router'
import React, { useEffect } from 'react'
import { apiGetAlbumById, getPlaylistDetail, getTracksByPlayListWithForeign } from '@/api';
import { Album, Pivot_PlaylistTrackLink, Playlist, Track } from '@/entities';
import { useLocation } from 'react-router-dom';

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

  const history = useHistory();
  const [data, setData] = React.useState<any>();
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const type = params.get('type');
  const goBack = () => {
    history.goBack();
  }

  const initData = async () => {
    try {
      if (type === 'playlist') {
        const tracksRes = await getTracksByPlayListWithForeign(Number(id));
        setData(tracksRes);
      } else {
        const res = await apiGetAlbumById(Number(id));
        setData(res);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    initData();
  }, []);

  return (
    <div className="bg-home-image h-full container pb-[100px]">
      <div className="text-white pt-4 h-full overflow-y-auto">
        <div className="flex items-center bg-header h-[140px] fixed top-0 left-0 right-0 z-10 px-4 pb-2 pt-8">  
          <IonIcon icon={chevronBackOutline} className="text-xl" onMouseDown={goBack}/>
          {/* <div className="relative pl-4 z-100">
            <CustomSearchInput placeholder="Search for songs" className="pl-4" />
          </div> */}
          {/* <ResultList isShow={true} results={[]} /> */}
        </div>
        <div className="mt-30">
          <div className="w-full p-4 flex justify-center">
            <img
              src={data?.coverImageUrl || ''}
              className="w-[200px] h-[200px] object-cover rounded-lg"
              alt="Playlist cover"
            />
          </div>
          <div className="mt-2">
            <div>
              <IonText className="text-xl font-bold">
                {type === 'playlist' ? (data as Playlist)?.name : (data as Album)?.title}
              </IonText>
              {/* <div className="flex items-center gap-2 mt-2">
                <IonAvatar className="w-[30px] h-[30px] object-cover rounded-lg">
                  <IonImg src={fakeData.image} />
                </IonAvatar>
                <IonLabel className="text-xs">User name</IonLabel>
              </div> */}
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
              type === 'album' ?
                (data?.tracks as Track[])?.map((track, index) => (
                  <CardSongItem
                    key={index}
                    song={track}
                  />
                ))
                : ((data?.playlist_track_links as Pivot_PlaylistTrackLink[])?.map((data) => (
                  <CardSongItem
                    key={data.id}
                    song={data.track}
                  />
                )))
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlayListPage
