import { Router } from "express"
import AuthController from "../controllers/AuthController.js"
import asyncHandler from "../utils/asyncHandler.js"
import auth from "../middleware/auth.js"
const authRoutes = Router()
const authController = new AuthController()

authRoutes.post('/signup', asyncHandler(authController.signup.bind(authController)))
authRoutes.post('/login', asyncHandler(authController.login.bind(authController)))
authRoutes.post('/me', auth, asyncHandler(authController.me.bind(authController)))
authRoutes.post('/logout', auth, asyncHandler(authController.logout.bind(authController)))
// authRoutes.get('/google', asyncHandler(authController.googleLogin.bind(authController)))

export default authRoutes