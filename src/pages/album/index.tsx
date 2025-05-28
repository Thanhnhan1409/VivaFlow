import { IonIcon, IonText } from '@ionic/react'
import { PlayListDefault } from '@/assets'  
import { chevronBackOutline, playCircle } from 'ionicons/icons'
import CardSongItem from '@/components/song/card-song'
import './style.scss'
import { useHistory, useParams } from 'react-router'
import React, { useEffect } from 'react'
import { apiGetAlbumById } from '@/api';
import { Album, Track } from '@/entities';

function AlbumPage() {
  const history = useHistory();
  const [data, setData] = React.useState<Album>();
  const { id } = useParams<{ id: string }>();
  const goBack = () => {
    history.goBack();
  }

  const initData = async () => {
    try {
      const res = await apiGetAlbumById(Number(id));
      setData(res);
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
        </div>
        <div className="mt-30">
          <div className="w-full p-4 flex justify-center">
            <img
              src={data?.coverImageUrl || PlayListDefault}
              className="w-[200px] h-[200px] object-cover rounded-lg"
              alt="Playlist cover"
            />
          </div>
          <div className="mt-2">
            <div>
              <IonText className="text-xl font-bold">
                {data?.title}
              </IonText>
            </div>
          </div>
          <div className="w-full flex items-center justify-between mt-4">
            <div className="flex items-center gap-4">
              <IonIcon icon={playCircle} color="primary" className="text-4xl" />
            </div>
          </div>
          <div className="mt-4 pb-10">
            {
              (data?.tracks as Track[])?.length > 0 ?
              (data?.tracks as Track[])?.map((track) => (
                <CardSongItem
                  key={track.id}
                  song={track}
                />
              ))
              : <div className="text-gray-400 text-center">Album empty</div>
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default AlbumPage
