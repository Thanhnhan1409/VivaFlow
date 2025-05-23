export type LoginRespDto = {
  accessToken: string
  refreshToken: string
  firstLogin?: boolean
}

export type RecommendationRespDto = {
  result: string[]
};