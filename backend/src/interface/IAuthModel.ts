export interface IAuthService {
    id?: number
    name: string
    email: string
    password: string
    auth_provider: "GOOGLE" | "EMAIL"
    is_verified: boolean
    verfication_token: number
}

export interface IAuthLoginService {
    email: string,
    password: string
}

// export interface IAuthPofile{
//     email:string,
//     location:string
//     phone:string
//     profileImage:string | null
// }