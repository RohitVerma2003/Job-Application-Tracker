import axios from "axios";
import {
  type IAuthLoginService,
  type IAuthService,
} from "../interface/IAuthModel.js";
import ApiError from "../utils/ApiError.js";
// import { oauth2client } from "../utils/googleConfig";
import { prisma } from "../lib/prisma.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

export default class AuthService {
  async generateTokenAndSetCookie(userId: number) {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
      });
      if (!user) {
        throw new ApiError(404, "Cannot generate tokens");
      }

      const token = jwt.sign(
        {
          id: user.id,
          name: user.name,
          email: user.email,
        },
        process.env.JWTSECRET || "",
        { expiresIn: "15d" },
      );

      return token;
    } catch (error) {
      console.error("Error in generateTokenAndSetCookie:", error);
      throw new ApiError(500, "Failed to generate tokens");
    }
  }

  async signupUser(user: IAuthService) {
    try {
      const isUserExist = await prisma.user.findUnique({
        where: { email: user.email },
      });

      if (isUserExist)
        throw new ApiError(401, "User already exist, please try login!");

      const hashedPassword = await bcrypt.hash(user.password, 10);

      const newUser = await prisma.user.create({
        data: {
          name: user.name,
          email: user.email,
          password: hashedPassword,
          auth_provider: user.auth_provider,
          is_verified: user.is_verified,
          verification_token: 0,
        },
      });

      const token = await this.generateTokenAndSetCookie(newUser.id);
      return { user: newUser, token };
    } catch (error) {
      console.error("Error in signup user:", error);
      throw new ApiError(500, "Failed to signup user");
    }
  }

  async loginUser(user: IAuthLoginService) {
    const loggedInUser = await prisma.user.findFirst({
      where: { email: user.email },
    });
    if (!loggedInUser) {
      throw new ApiError(401, "User not found");
    }

    const isCorrectPassword = await bcrypt.compare(
      user.password,
      loggedInUser.password || "",
    );

    if (!isCorrectPassword) {
      throw new ApiError(401, "Incorrect email or password");
    }

    const token = await this.generateTokenAndSetCookie(loggedInUser.id);
    return { token, user: loggedInUser };
  }

  // async updateProfile(profile: IAuthPofile) {
  //     try {
  //         const data = await UserModel.update(
  //             {
  //                 phone: profile.phone,
  //                 location: profile.location,
  //                 profileImage: profile.profileImage,
  //             },
  //             {
  //                 where: { email: profile.email },
  //                 validate: false,
  //             })
  //         return data
  //     } catch (error) {
  //         console.log(error)
  //         throw new ApiError(401, "Error while updating profile")
  //     }
  // }

  // async getAdminId() {
  //     try {
  //         return await UserModel.findOne({
  //             where: {
  //                 role: 'admin'
  //             }
  //         })
  //     } catch (error) {
  //         console.log(error)
  //         throw new ApiError(401, "Error while fetching admin")
  //     }
  // }

  // async googleLogin(code: any) {
  //     try {
  //         const googleResponse = await oauth2client.getToken(code);
  //         oauth2client.setCredentials(googleResponse.tokens);

  //         const userResponse = await axios.get(
  //             `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${googleResponse.tokens.access_token}`
  //         );
  //         const { email, name } = userResponse.data;

  //         let user = await UserModel.findOne({ where: { email } });
  //         if (!user) {
  //             user = await UserModel.create({
  //                 name,
  //                 email,
  //                 password: "googleLogin",
  //                 role: "student",
  //                 authType: "google",
  //                 isVerified: true
  //             });
  //         }
  //         return { user, token: googleResponse?.tokens?.access_token }

  //     } catch (error) {
  //         console.log(error);
  //         throw new ApiError(500, "Error while login through google")
  //     }
  // };
}
