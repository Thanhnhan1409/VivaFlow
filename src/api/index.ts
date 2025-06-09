import { $delete, $get, $post, $put } from "@/utils/axios"
import { AddTrackToPlaylistDto, FindManyTrackQueryDto, LoginDto, PlayListDTO, RegisterDto, UpdateUserDto } from "./req.dto"
import { LoginRespDto, PlaylistWithForeign, RecommendationRespDto } from "./res.dto"
import { Album, Artist, FindManyArtistQueryDto, Lyrics, Pivot_UserFavouriteTrack, Playlist, ResponseData, Track, User } from "@/entities"
import { $recommendationPost } from "@/utils/recommendationAxios"
import { $searchGet } from "@/utils/searchAxios"

export const apiLogin = async (payload: LoginDto) => {
    return $post<LoginRespDto>(`/auth/login`, {
        ...payload,
    }).then((resp) => resp.data)
}

export const apiRegister = async (payload: RegisterDto) => {
    return $post<LoginRespDto>(`/auth/register`, {
        ...payload,
    }).then((resp) => resp.data)
}

export const getMe = async () => {
    return $get<User>(`/auth/me`).then((resp) => resp.data)
}

export const updateProfile = async (payload: UpdateUserDto ) => {
    return $put<any>('/user/update-profile', {
        ...payload
    } ).then((resp) => resp.data)
}
// TRACKS

/**
 * Get Recommendation by recent played tracks, if it's empty, get random most played tracks
 */
export async function getAllTracks(searchText: string, pageNumber: number = 1, pageSize: number = 20) {
    return $get<ResponseData>(`/track?searchText=${searchText}&pageNumber=${pageNumber}&pageSize=${pageSize}`).then(
        (resp) => resp.data
    )
}

export async function getTracksByConditions(payload: FindManyTrackQueryDto) {
    const query = new URLSearchParams();

    if (payload.ids?.length) {
        payload.ids.forEach(id => query.append('ids', id.toString()));
    }

    if (payload.spotifyIds?.length) {
        payload.spotifyIds.forEach(id => query.append('spotifyIds', id));
    }

    if (payload.pageNumber != null) {
        query.append('pageNumber', payload.pageNumber.toString());
    }

    if (payload.pageSize != null) {
        query.append('pageSize', payload.pageSize.toString());
    }
    const queryString = query.toString();
    return $get<ResponseData>(`/track/get-many-by-query?${queryString}`).then((resp) => resp.data)
}

export async function getTracksInAlbum(albumId: number) {
    return $get<Track[]>(`/track/with-album/${albumId}`).then((resp) => resp.data)
}

export async function getTracksInPlayList(playlistId: number) {
    return $get<Track[]>(`/playlist/${playlistId}/tracks`).then((resp) => resp.data)
}

export async function deletePlayList(playlistId: number) {
    return $delete<Playlist>(`/playlist/${playlistId}`).then((resp) => resp.data)
}

export async function getGeneralRecommendationTracks() {
    // return $get<Track[]>(`/track/recommendation/recently-listening-based`).then(
    //     (resp) => resp.data
    // )
    return []
}

export async function getFavoriteTracks() {
    return $get<Pivot_UserFavouriteTrack[]>(`/user/favorite-tracks`).then((resp) => resp.data)
}

export async function getTracksByPlayListWithForeign(playlistId: number) {
    return $get<PlaylistWithForeign>(`/playlist/tracks-with-foreign/${playlistId}`).then((resp) => resp.data)
}

export async function getMyPlaylists() {
    return $get<Playlist[]>(`/playlist/my-playlists`).then((resp) => resp.data)
}

export async function getPlaylistDetail(playlistId: number) {
    return $get<Playlist>(`/playlist/${playlistId}`).then((resp) => resp.data)
}

export async function createPlaylist(payload: PlayListDTO) {
    return $post<Playlist>(`/playlist`, {...payload}).then((resp) => resp.data)
}

export async function updatePlaylist(
    playlistId: number,
    payload: Pick<Playlist, "name" | "description">
) {
    return $put<Playlist>(`/playlist/${playlistId}`, payload).then(
        (resp) => resp.data
    )
}

export async function addTrackToPlaylist(payload: AddTrackToPlaylistDto) {
    return $post<Playlist>(`/playlist/add-track`, payload).then(
        (resp) => resp.data
    )
}

export async function removeTrackFromPlaylist(payload: AddTrackToPlaylistDto) {
    return $post<Playlist>(`/playlist/remove-track`, payload).then(
        (resp) => resp.data
    )
}

export async function updatePlaylistCover(playlistId: number, file: File) {
    const formData = new FormData()
    formData.append("file", file)

    return $post<Playlist>(`/playlist/${playlistId}/set-cover`, formData).then(
        (resp) => resp.data
    )
}

export async function apiGetTrackById(trackId: number) {
    return $get<Track>(`/track/${trackId}`).then((resp) => resp.data)
}

export async function apiGetLyricsById(trackId: number) {
    return $get<Lyrics>(`/track/get-lyrics/${trackId}`).then((resp) => resp.data)
}

export async function apiTrackListenToTrack(trackId: number) {
    return $post(`/track/${trackId}/listen`)
}

export async function apiGetRecommendationForPlaylists(playlistId: number) {
    return $get<Track[]>(`/playlist/${playlistId}/recommend-tracks`).then(
        (resp) => resp.data
    )
}

/**
 * Popular
 */

export async function apiGetPopularArtists() {
    // return $get<Artist[]>(`/artist/popular`).then((resp) => resp.data)
    return []
}

export async function apiGetPopularAlbums() {
    return $get<Album[]>(`/album/popular`).then((resp) => resp.data)
}

export async function getAllAlbumsWithArtist(id: number) {
    return $get<Album[]>(`/album/with-artist/${id}`).then((resp) => resp.data)
}

export async function apiGetPopularTracks() {
    return $get<Track[]>(`/track/popular`).then((resp) => resp.data)
}

export async function apiGetRandomPopularTracks() {
    // const result = await $get<Track[]>(`/track/popular?limit=100`).then(
    //     (resp) => resp.data
    // )

    // result.sort(() => Math.random() - 0.5)

    return [].slice(0, 10)
}

export async function apiGetArtistById(artistId: string) {
    return $get<Artist>(`/artist/${artistId}`).then((resp) => resp.data)
}

export async function apiGetSimilarArtists(artistId: number) {
    return $get<Artist[]>(`/artist/${artistId}/similar-artists?limit=10`).then(
        (resp) => resp.data
    )
}

export async function getTracksOfArtist(artistId: number) {
    return $get<Artist>(`/artist/with-tracks/${artistId}`).then(
        (resp) => resp.data
    )
}

export async function apiSearchTrackByTitle(title?: string) {
    if (!title?.length) {
        return []
    }

    return $get<Track[]>(`/track/search-by-title?text=${title}&limit=20`).then(
        (resp) => resp.data
    )
}

export async function apiSearchTrackByLyrics(lyrics?: string) {
    if (!lyrics?.length) {
        return []
    }

    return $get<Track[]>(
        `/track/search-by-lyrics?text=${lyrics}&limit=20`
    ).then((resp) => resp.data)
}

export async function getAllLikedTrack() {
    return $get<Track[]>(`/track/liked-tracks'`).then(
        (resp) => resp.data
    )
}

export async function getAllArtists(pageNumber: number = 1, pageSize: number = 10) {
    return $get<ResponseData>(`/artist?pageNumber=${pageNumber}&pageSize=${pageSize}`).then(
        (resp) => resp.data
    )
}

export async function getAllArtistsByConditions(payload: FindManyArtistQueryDto) {
    const query = new URLSearchParams();

    if (payload.ids?.length) {
        payload.ids.forEach(id => query.append('ids', id.toString()));
    }

    if (payload.spotifyIds?.length) {
        payload.spotifyIds.forEach(id => query.append('spotifyIds', id));
    }

    if (payload.page != null) {
        query.append('page', payload.page.toString());
    }

    if (payload.pageSize != null) {
        query.append('pageSize', payload.pageSize.toString());
    }
    const queryString = query.toString();
    return $get<ResponseData>(`/artist/find-many?${queryString}`).then((resp) => resp.data)
}

export async function apiSearchArtistByName(name: string = '', pageNumber: number = 1, pageSize: number = 10) {
    return $get<ResponseData>(`/artist/search-by-name/${name}?pageNumber=${pageNumber}&pageSize=${pageSize}`).then(
        (resp) => resp.data
    )
}

export async function toggleFollowArtist(artistIds: number[]) {
    return $post(`/artist/toggle-follow`, {
        idList: artistIds,
    })
}

export async function getFollowedArtists() {
    return $get<Artist[]>(`/artist/followed`).then((resp) => resp.data)
}

export async function apiSearchAlbumByName(name?: string) {
    if (!name?.length) {
        return []
    }

    return $get<Album[]>(`/album/search/${name}`).then((resp) => resp.data)
}

export async function apiGetRecentPlayTracks() {
    return $get<Track[]>(`/track/get-recent`).then((resp) => resp.data)
}

export async function getAllAlbums(pageNumber: number = 1, pageSize: number = 10) {
    return $get<ResponseData>(`/album?pageNumber=${pageNumber}&pageSize=${pageSize}`).then(
        (resp) => resp.data
    )
}

export async function apiGetAlbumById(albumId: number) {
    return $get<Album>(`/album/${albumId}`).then((resp) => resp.data)
}

export async function dislikeTrack(trackId: number) {
    return $post(`/track/${trackId}/toggle-like`, {
        trackId,
        toggleOn: 0,
    })
}

export async function likeTrack(trackId: number) {
    return $post(`/track/${trackId}/toggle-like`, {
        trackId,
        toggleOn: 1,
    })
}

// Recommendation api
export async function getRecommendationArtists(artistId: string) {
    return $recommendationPost<RecommendationRespDto>(`/recommend-similar-artists`, {
        artistId,
    }).then((resp) => resp.data)
}

export async function getRecommendationTracks(trackIds: string[]) {
    return $recommendationPost<RecommendationRespDto>(`/recommend-similar-tracks`, {
        trackIds,
    }).then((resp) => resp.data)
}

//search api
export async function searchTracksByLyrics(lyrics: string, pageSize: number = 10) {
    return $searchGet<RecommendationRespDto>(`/search-track-by-lyrics?query=${lyrics}&limit=${pageSize}`).then(
        (resp) => resp.data
    )
}