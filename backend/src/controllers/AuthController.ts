import type { Request, Response } from "express";
import AuthService from "../services/AuthService.js";
import ApiError from "../utils/ApiError.js";
import type { IAuthRequest } from "../interface/IAuthRequest.js";
import { httpOption } from "../utils/httpOption.js";

class AuthController {
  private authService: AuthService;
  constructor() {
    this.authService = new AuthService();
  }

  async signup(req: Request, res: Response) {
    const { name, email, password } = req.body;
    if ([name, email, password].some((obj) => obj?.trim() === "")) {
      throw new ApiError(400, "All fields are mandatory");
    }
    const { user, token } = await this.authService.signupUser({
      name,
      email,
      password,
      auth_provider: "EMAIL",
      is_verified: false,
      verfication_token: 0,
    });

    return res.status(201).cookie("token", token, httpOption).json({
      success: true,
      data: {
        user,
        token,
      },
      message: "Signup successfull",
    });
  }

  async login(req: Request, res: Response) {
    const { email, password } = req.body;
    if (!email || !password) {
      throw new ApiError(401, "All fields are mandatory");
    }
    const { user, token } = await this.authService.loginUser({
      email,
      password,
    });

    return res.status(200).cookie("token", token, httpOption).json({
      success: true,
      data: {
        token,
        user,
      },
      message: "Loggedin successfull",
    });
  }

  async me(req: IAuthRequest, res: Response) {
    const user = req.user;
    if (!user) {
      return res.status(401).json({ message: "Session expired" });
    }
    res.status(200).json({ isLoggedIn: true, user });
  }

//   async updateProfile(req: Request, res: Response) {
//     const { email, phone, location, password } = req.body;
//     const profileImage = req.file || null;
//     const relativeProfileImage = profileImage
//       ? path.join("uploads", path.basename(profileImage.path))
//       : null;
//     await this.authService.updateProfile({
//       email,
//       phone,
//       location,
//       profileImage: relativeProfileImage,
//     });

//     const { accessToken, loggedInUser: user } =
//       await this.authService.loginUser({ email, password });

//     const admin = await this.authService.getAdminId();
//     // create chat
//     await this.chatService.createChat({
//       user1Id: user?.userId,
//       user2Id: admin?.userId || 0,
//     });

//     return res.status(201).json({
//       success: true,
//       data: {
//         accessToken,
//         user,
//       },
//       message: "Signup successfull",
//     });
//   }

  async logout(req: IAuthRequest, res: Response) {
    return res
      .status(200)
      .clearCookie("token", httpOption)
      .json({ success: true, message: "Logged out successfully" });
  }

//   async googleLogin(req: Request, res: Response) {
//     const code = req.query.code;
//     if (!code || typeof code !== "string") {
//       return res.status(400).json({ error: "Invalid code parameter" });
//     }
//     const { user, token } = await this.authService.googleLogin(code);
//     return res.status(200).json({
//       success: true,
//       data: {
//         accessToken: token,
//         user,
//       },
//       message: "Loggedin successfull",
//     });
//   }
}

export default AuthController;
