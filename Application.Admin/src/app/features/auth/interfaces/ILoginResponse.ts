import { IUser } from "@app/core/interfaces/IUser";

export interface ILoginResponse {
  user: IUser;
  token: string;
  refreshToken: string;
  expiresIn: number;
}
