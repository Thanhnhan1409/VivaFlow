import { MouseEvent, useEffect, useRef, useState } from 'react'
import './style.scss'
import { IonLabel, IonRadio, IonSegment, IonSegmentButton, IonSegmentContent, IonSegmentView } from '@ionic/react';
import PlayListCardItem from '@/components/play-list/CardItem'
import CardSongItem from '@/components/song/card-song'
import RecommendationCard from '@/components/song/RecommendationCard'
import CustomSearchInput from '@/components/custom-input/CustomSearchInput';
import ResultList from '@/components/song/ResultList';
import { useLoadingCommonStore } from '@/store/loading.store';
import { apiGetRecentPlayTracks, getAllAlbums, getAllArtists, getAllArtistsByConditions, getAllTracks, getFavoriteTracks, getFollowedArtists, getMyPlaylists, getPlaylistDetail, getRecommendationArtists, getRecommendationTracks, getTracksByConditions, getTracksByPlayListWithForeign, getTracksOfArtist, searchTracksByLyrics } from '@/api';
import { Album, Artist, Pivot_PlaylistTrackLink, Playlist, Track } from '@/entities';
import ArtistCard from '@/components/artist/ArtistCard';
import { useAuthStore } from '@/store/auth.store';
import { useHistory } from 'react-router'
import { debounce } from 'lodash';
import { useFollowedArtistStore } from '@/store/followedArtist.store';
import RecommendedArtistCard from '@/components/artist/RecommendedCard';
import { useLikedSongStore } from '@/store/likedSong.store';
import { useRecommendationSystemStore } from '@/store/recommendationSystem.store';
import { useSongModalStore } from '@/store/song.store';
import AlbumCard from '@/components/play-list/AlbumCard';
import { useCurrentPlayListStore } from '@/store/currentPlayList.store';
import { useNextSongListStore } from '@/store/nextSongList.store';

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
  const { recommendedTracks, recommendedArtists, setRecommendedArtists, setRecommendedTracks } = useRecommendationSystemStore();
  const { setCurrentSong, currentSong, setCurrentTrackId } = useSongModalStore();
  const { setCurrentPlayList, setCurrentPlayListWithTracks } = useCurrentPlayListStore();
  
  const history = useHistory()

  const searchQueryRef = useRef<HTMLIonSearchbarElement>(null);
  const searchRef = useRef<HTMLDivElement | null>(null);
  const [pagination, setPagination] = useState({
    pageNumber: 1,
    pageSize: 20
  });
  const [focused, setFocused] = useState<boolean>(false);
  const [searchType, setSearchType] = useState<string>('name');

  const [searchText, setSearchText] = useState<string>('');
  const [trackList, setTrackList] = useState<Track[]>([]);
  const [artistList, setArtistList] = useState<Artist[]>([]);
  const [albumList, setAlbumList] = useState<Album[]>([]);
  const [myPlayLists, setMyPlayLists] = useState<Playlist[]>([]);
  const [suggestedArtists, setSuggestedArtists] = useState<Artist[]>(recommendedArtists);
  const [suggestedTracks, setSuggestedTracks] = useState<Track[]>(recommendedTracks);
  const [searchList, setSearchList] = useState<Track[]>([]);
  const [recentlyTrackList, setRecentlyTrackList] = useState<Track[]>([]);

  const { setLikedTrackIdList } = useLikedSongStore();
  const { setNextSongList } = useNextSongListStore();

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
        const [followedArtistRes, recentPlayTracksRes, likedTracksRes] = await Promise.all([
          getFollowedArtists(),
          apiGetRecentPlayTracks(),
          getFavoriteTracks()
        ]);
        setArtists(followedArtistRes);
        setRecentlyTrackList(recentPlayTracksRes);
        if(!(recommendedArtists.length > 0 || recommendedTracks.length > 0)) {
          const likedTrackIds = likedTracksRes.map((item) => item.track?.id || -1);
          setLikedTrackIdList(likedTrackIds);
          const suggestedArtistIdDTO = followedArtistRes.map((artist) => artist.spotifyArtistId)[0];
          const followedArtistId = followedArtistRes.map((artist) => artist.id)[0];
          const { result } = await getRecommendationArtists(suggestedArtistIdDTO || '');
          
          const suggestedArtistsRes = await getAllArtistsByConditions({
            spotifyIds: result,
          });
          setSuggestedArtists(suggestedArtistsRes.data as Artist[]);
          setRecommendedArtists(suggestedArtistsRes.data as Artist[]);
          let recentlyTrackIds = [];
          if(recentPlayTracksRes.length > 0) {
            recentlyTrackIds = recentPlayTracksRes.map((track) => track.spotifyTrackId);
          } else {
            const {tracks: firstList} = await getTracksOfArtist(followedArtistId);
            recentlyTrackIds = firstList?.map((track) => track.spotifyTrackId) || [];
          }
          const { result: tracksResult } = await getRecommendationTracks(recentlyTrackIds.slice(0, 5));
          const suggestedTracksRes = await getTracksByConditions({
            spotifyIds: tracksResult,
          });
          setNextSongList(suggestedTracksRes.data as Track[]);
          setSuggestedTracks(suggestedTracksRes.data as Track[]);
          setRecommendedTracks(suggestedTracksRes.data as Track[]);
        }

        const myPlayListsRes = await getMyPlaylists();
        setMyPlayLists(myPlayListsRes);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }
  const getTracksData = async () => {
    try {
      // const currentPage = reset ? 1 : pagination.pageNumber
      const trackRes = await getAllTracks(searchText, pagination.pageNumber, 30);
      setSearchList(trackRes?.data as Track[])
      if(!focused) {
        setTrackList(trackRes?.data as Track[])
      }
      if(!currentSong.id) {
        setCurrentSong((trackRes?.data[0] as Track) || null);
        setCurrentTrackId((trackRes?.data[0] as Track)?.id || -1);
      }
      setNextSongList(trackRes?.data as Track[]);
    } catch (error) {
      console.log(error);
    }
  }
  const goToDetailPlaylist = async (id: number) => {
    try {
      const playlistRes = await getPlaylistDetail(id);
      setCurrentPlayList(playlistRes);
      const tracksRes = await getTracksByPlayListWithForeign(Number(id));
      const trackLists: Track[] = [];
      tracksRes.playlist_track_links?.forEach((link: Pivot_PlaylistTrackLink) => {
        if(link.track && !trackLists.some((track) => track.id === link.track?.id)) {
          trackLists.push(link.track);
        }
      })
      setNextSongList(trackLists);
      setCurrentPlayListWithTracks(trackLists);
      history.push(`/playlist/${id}`);
    } catch (error) {
      console.log('Error navigating to playlist:', error);
    }
  }

  const getTracksByLyrics = async () => {
    try {
      const { result } = await searchTracksByLyrics(searchText);
      const tracksRes = await getTracksByConditions({
        spotifyIds: result,
      });
      setSearchList(tracksRes.data as Track[]);
    } catch (error) {
      console.log(error);
    }
  }

  const changeType = (e: React.PointerEvent<HTMLDivElement>, type: string) => {
    e.stopPropagation();
    setSearchType(type);
    setFocused(true);
  }
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!searchRef.current) return;
  
      if (searchRef.current.contains(event.target as Node)) {
        setFocused(true);
      } else {
        setFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside as unknown as EventListener);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside as unknown as EventListener);
    };
  }, []);
  useEffect(() => {
    if(searchType === 'name') {
      getTracksData();
    } else {
      getTracksByLyrics();
    }
  }, [searchText, pagination.pageNumber, pagination.pageSize]);
  useEffect(() => {
    initData();
  }, []);
  return (
    <div className={`container bg-home-image home-container relative ${ focused ? 'overflow-hidden': 'overflow-y-auto'}`}>
      {/* <CardSongItem /> */}
      <div className="flex flex-col gap-2">
        <p className="text-xl font-bold">Welcome back!</p>
        <p className="text-sm text-[#A5A5A5]">What do you feel like today?</p>
      </div>
      <div className={`absolute left-0 right-0 transition-all duration-500 px-2 z-30 ${
          focused ? 'top-16' : 'top-[155px] -translate-y-1/2'
        }`}
      >
        <div className="relative" ref={searchRef}>
          <CustomSearchInput
            ref={searchQueryRef}
            placeholder="Search for songs"
            onFocus={() => setFocused(true)}
            onIonChange={debounce((event: Event) => setSearchText((event.target as HTMLInputElement).value), 300)}
          />
          {focused &&
            <div className="search-options-container absolute left-0 right-0 ">
              <div className="custom-radio-group">
                <div 
                  className={`custom-radio-option option-lyrics ${searchType === 'lyrics' ? 'selected' : ''}`}
                  onPointerDown={(e:  React.PointerEvent<HTMLDivElement>) => changeType(e, 'lyrics')}
                >
                  <span className="text-sm">Search by Lyrics</span>
                  <IonRadio 
                    value="lyrics" 
                    className="hidden-radio"
                  />
                </div>
                <div 
                  className={`custom-radio-option option-name ${searchType === 'name' ? 'selected' : ''}`}
                  onPointerDown={(e: React.PointerEvent<HTMLDivElement>) => changeType(e, 'name')}
                >
                  <span className="text-sm">Search by Name</span>
                  <IonRadio 
                    value="name" 
                    className="hidden-radio"
                  />
                </div>
              </div>
            </div>
          }
        </div>
      </div>
      {/* List result search */}
      <ResultList isShow={focused} resultList={searchList} handleClick={() => setFocused(false)} />
      {signedIn() && 
      <>
        <div className="flex flex-col gap-2 items-start my-4 mt-18">
          <IonLabel className="text-lg font-semibold my-2">Just for You</IonLabel>
          <div className="flex items-start overflow-x-auto gap-2 w-full flex-nowrap pt-4">
            {
              suggestedTracks.map((track) => (
                <RecommendationCard key={track.id} track={track} />
              ))
            }
          </div>
        </div>
        { recentlyTrackList.length > 0 && <div className="flex flex-col gap-2 items-start my-4">
          <IonLabel className="text-lg font-semibold my-2">Recently Played</IonLabel>
          <div className="flex items-start overflow-x-auto gap-2 w-full flex-nowrap pt-4">
            {
              recentlyTrackList.map((track) => (
                <RecommendationCard key={track.id} track={track} />
              ))
            }
          </div>
        </div>}
      </>
      }
      <div className={`${!signedIn() && 'mt-18'}`}>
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
                trackList.map((track) => (
                  <CardSongItem key={track.id} song={track} />
                ))
              }
            </div>
          </IonSegmentContent>
          <IonSegmentContent id={'Artists'}>
            <div className="flex flex-col w-full pl-4 gap-2">
              {
                artistList.map((artist) => (
                  <ArtistCard key={artist.id} artist={artist} />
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
              <AlbumCard key={album.id} data={album}/>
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
                myPlayLists?.map((playList) => (
                  <PlayListCardItem key={playList.id} data={playList} handleClick={goToDetailPlaylist}/>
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
