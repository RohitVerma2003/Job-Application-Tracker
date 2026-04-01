class ApiError extends Error {
    statusCode!: number
    message!: string
    errors?: any
    stack?: any
    constructor(statusCode: number, message: string = "something went wrong", errors?: any, stack?: any) {
        super(message)
        this.statusCode = statusCode || 500
        this.message = message
        this.errors = errors

        if (stack) {
            this.stack = stack
        } else {
            Error.captureStackTrace(this, this.constructor)
        }
    }
}

export default ApiError