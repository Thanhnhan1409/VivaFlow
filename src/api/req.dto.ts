export type RegisterDto = {
  email: string
  firstName: string
  lastName: string
  userName: string
  password: string
  confirmPassword?: string
}

export type LoginDto = {
  email: string
  password: string
}
