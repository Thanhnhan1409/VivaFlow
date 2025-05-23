import { useEffect, useState } from 'react'
import './style.scss'
import { IonLabel, IonSegment, IonSegmentButton, IonSegmentContent, IonSegmentView } from '@ionic/react';
import PlayListCardItem from '@/components/play-list/CardItem'
import CardSongItem from '@/components/song/card-song'
import RecommendationCard from '@/components/song/RecommendationCard'
import CustomSearchInput from '@/components/custom-input/CustomSearchInput';
import ResultList from '@/components/song/ResultList';
import { useLoadingCommonStore } from '@/store/loading.store';
import { apiGetRecentPlayTracks, getAllAlbums, getAllArtists, getAllArtistsByConditions, getAllTracks, getFollowedArtists, getMyPlaylists, getRecommendationArtists, getRecommendationTracks, getTracksByConditions, getTracksOfArtist } from '@/api';
import { Album, Artist, Playlist, Track } from '@/entities';
import ArtistCard from '@/components/artist/ArtistCard';
import LibraryCard from '@/components/play-list/LibraryCard';
import { useAuthStore } from '@/store/auth.store';
import { useHistory } from 'react-router'
import { debounce } from 'lodash';
import { useFollowedArtistStore } from '@/store/followedArtist.store';
import RecommendedArtistCard from '@/components/artist/RecommendedCard';

// enum SegmentEnum {
//   Artist = "artist",
//   Album = "album",
//   Track = "track",
// }

const labelItems = [ 'Tracks', 'Artists']

function HomePage() {
  const { setIsLoading } = useLoadingCommonStore();
  const { setArtists } = useFollowedArtistStore();
  const { signedIn } = useAuthStore();
  const history = useHistory()

  const [pagination, setPagination] = useState({
    pageNumber: 1,
    pageSize: 20
  });
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [focused, setFocused] = useState<boolean>(false);

  const [searchText, setSearchText] = useState<string>('');
  const [trackList, setTrackList] = useState<Track[]>([]);
  const [artistList, setArtistList] = useState<Artist[]>([]);
  const [albumList, setAlbumList] = useState<Album[]>([]);
  const [myPlayLists, setMyPlayLists] = useState<Playlist[]>([]);
  const [suggestedArtists, setSuggestedArtists] = useState<Artist[]>([]);
  const [suggestedTracks, setSuggestedTracks] = useState<Track[]>([]);

  const initData = async () => {
    try {
      setIsLoading(true);
      const [albumRes, artistRes] = await Promise.all([
        getAllAlbums(pagination.pageNumber, pagination.pageSize),
        getAllArtists(pagination.pageNumber, pagination.pageSize),
      ]);
      setAlbumList(albumRes?.data as Album[]);
      setArtistList(artistRes?.data as Artist[]);

      if(signedIn()) {
        const [followedArtistRes, recentPlayTracksRes] = await Promise.all([
          getFollowedArtists(),
          apiGetRecentPlayTracks()
        ]);
        setArtists(followedArtistRes);
        const suggestedArtistIdDTO = followedArtistRes.map((artist) => artist.spotifyArtistId)[0];
        const followedArtistId = followedArtistRes.map((artist) => artist.id)[0];
        const { result } = await getRecommendationArtists(suggestedArtistIdDTO || '');
        
        const suggestedArtistsRes = await getAllArtistsByConditions({
          spotifyIds: result,
        });
        setSuggestedArtists(suggestedArtistsRes.data as Artist[]);
        let recentlyTrackIds = [];
        if(recentPlayTracksRes.length > 0) {
          recentlyTrackIds = recentPlayTracksRes.map((track) => track.spotifyTrackId);
        } else {
          const {tracks: firstList} = await getTracksOfArtist(followedArtistId);
          recentlyTrackIds = firstList?.map((track) => track.spotifyTrackId) || [];
        }
        const { result: tracksResult } = await getRecommendationTracks(recentlyTrackIds);
        const suggestedTracksRes = await getTracksByConditions({
          spotifyIds: tracksResult,
        });
        setSuggestedTracks(suggestedTracksRes.data as Track[]);
        const myPlayListsRes = await getMyPlaylists();
        setMyPlayLists(myPlayListsRes);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }
  const getTracksData = async (reset = false) => {
    try {
      const currentPage = reset ? 1 : pagination.pageNumber
      const trackRes = await getAllTracks(searchText, pagination.pageNumber, pagination.pageSize);
      if (trackRes?.data.length === 0) {
        setHasMore(false);
      } else {
        if (reset) {
          setTrackList(trackRes?.data as Track[])
        } else {
          setTrackList((prev) => [...prev, ...trackRes.data as Track[]])
        }

        setPagination((prev) => ({
          ...prev,
          pageNumber: currentPage + 1,
        }))
      }
    } catch (error) {
      console.log(error);
    }
  }
  const goToDetailPlaylist = (id: number) => {
    history.push(`/playlist/${id}`)
  }
  useEffect(() => {
    initData();
  }, []);
  useEffect(() => {
    getTracksData(true);
  }, [searchText, pagination.pageNumber, pagination.pageSize]);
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
          onIonInput={debounce((event: Event) => setSearchText((event.target as HTMLInputElement).value), 300)}
        />
      </div>
      {/* List result search */}
      <ResultList isShow={focused} resultList={trackList} />
      <div className="flex flex-col gap-2 items-start my-4 mt-18">
        <IonLabel>Just for You</IonLabel>
        <div className="flex items-start overflow-x-auto gap-2 w-full flex-nowrap pt-4">
          {
            suggestedTracks.map((track, index) => (
              <RecommendationCard key={index} track={track} />
            ))
          }
        </div>
      </div>
      <div>
        <IonSegment scrollable={true} value="Tracks">
          {
            labelItems.map((item, index) => (
              <IonSegmentButton key={index} value={item} contentId={item}>
                <IonLabel className="text-white">{item}</IonLabel>
              </IonSegmentButton>
            ))
          }
        </IonSegment>
        <IonSegmentView className="mt-4">
          <IonSegmentContent id={'Tracks'}>
            <div className="flex flex-col w-full">
              {
                trackList.map((track, index) => (
                  <CardSongItem key={index} song={track} />
                ))
              }
            </div>
          </IonSegmentContent>
          <IonSegmentContent id={'Artists'}>
            <div className="flex flex-col w-full pl-4 gap-2">
              {
                artistList.map((artist, index) => (
                  <ArtistCard key={index} artist={artist} />
                ))
              }
            </div>
          </IonSegmentContent>
          <IonSegmentContent id={'Albums'}>
            <div className="flex flex-col w-full pl-4 gap-2">
              {
                albumList.map((album) => (
                  <LibraryCard
                    id={album.id}
                    key={album.id}
                    title={album.title}
                    subTitle={album.artist?.name}
                    imgUrl={album?.coverImageUrl || ''}
                  />
                ))
              }
            </div>
          </IonSegmentContent>
        </IonSegmentView>
      </div>
      {
        signedIn() && (
          <div className="mt-4">
            <div className="text-lg font-semibold my-4">Artists You May Like</div>
            <div className="flex gap-4 items-start overflow-x-auto w-full flex-nowrap pt-2 mt-4">
            {
              suggestedArtists?.map((artist) => (
                <RecommendedArtistCard key={artist.id} artist={artist} className="" />
              ))
            }
            </div>
          </div>
        )
      }
      <div className="mt-4">
        <div className="text-lg font-semibold my-4">Albums</div>
        <div className={`flex gap-4 items-start overflow-x-auto w-full flex-nowrap pt-2 ${ signedIn() && myPlayLists.length > 0 ? 'mb-4' : 'mb-20'}`}>
          {
            albumList?.map((album) => (
              <PlayListCardItem key={album.id} data={album} handleClick={goToDetailPlaylist}/>
            ))
          }
        </div>
      </div>
      {
        signedIn() && myPlayLists.length > 0 && (
          <div className="mt-4">
            <div className="text-lg font-semibold my-4">Your Playlist</div>
            <div className="flex gap-4 items-start overflow-x-auto w-full flex-nowrap pt-2 mb-20">
              {
                myPlayLists?.map((playList, index) => (
                  <PlayListCardItem key={index} data={playList} handleClick={goToDetailPlaylist}/>
                ))
              }
            </div>
          </div>
        )
      }
    </div>
  )
}

export default HomePage
