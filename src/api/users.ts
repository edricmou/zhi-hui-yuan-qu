import { get, post } from "../utils/http/request";

interface LoginUser {
  username: string;
  password: string;
}
export const login = (data: LoginUser) => {
  return post("/login", data);
};

export const getMenu =() => {
  return get('/menu')
}