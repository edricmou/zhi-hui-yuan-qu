import { post } from "../utils/http/request";

interface LoginUser {
  username: string;
  password: string;
}
export const login = (data: LoginUser) => {
  return post("/login", data);
};
