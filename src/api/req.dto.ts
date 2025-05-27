export type RegisterDto = {
  email: string
  firstName: string
  lastName: string
  username: string
  password: string
  confirmPassword?: string
}

export type LoginDto = {
  email: string
  password: string
}

export type UpdateUserDto = {
  email?: string
  fullname?: string
  username?: string
  avatarImageUrl?: string
}

export type FindManyTrackQueryDto = {
  ids?: number[];
  spotifyIds?: string[];
  artistId?: number;
  albumId?: number;
  spotifyAlbumId?: string;
  spotifyArtistId?: string;
  playlistId?: number;
  pageNumber?: number;
  pageSize?: number;
}

export type PlayListDTO = {
  playListName: string;
  description?: string;
  coverImageUrl: string;
}

export type AddTrackToPlaylistDto = {
  playlistId: number;
  trackId: number;
}