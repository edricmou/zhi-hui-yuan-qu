import { post } from "../utils/request";

interface LoginUser {
  username: string;
  password: string;
}
export const login = (data: LoginUser) => {
  return post("/login", data);
};
