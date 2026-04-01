import type { NextFunction, Request, Response } from "express"


const asyncHandler = (fn: Function) => (req: Request, res: Response, next: NextFunction) => {
    try {
        fn(req, res, next)
    } catch (error) {
        console.log(error)
        next(error)
    }
}

export default asyncHandler
