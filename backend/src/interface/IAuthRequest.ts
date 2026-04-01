import type { Request } from "express"
import type { JwtPayload } from "jsonwebtoken"

export interface IAuthRequest extends Request {
    user: IUser | any
}

interface IUser {
    id: number,
    name:string,
    email: string,
}
