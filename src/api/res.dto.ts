import { Pivot_PlaylistTrackLink, User } from "@/entities";

export type LoginRespDto = {
  accessToken: string
  refreshToken: string
  firstLogin?: boolean
}

export type RecommendationRespDto = {
  result: string[]
};

export type PlaylistWithForeign = {
  ownerUser?: User;
  playlist_track_links?: Pivot_PlaylistTrackLink[];
}