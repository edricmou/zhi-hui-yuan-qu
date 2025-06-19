import { message } from "antd";
import axios, {
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";

const http = axios.create({
  // 请求地址前缀
  baseURL: "https://www.demo.com",
  // 请求超时时间
  timeout: 5000,
});

http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  return config;
});

http.interceptors.response.use((response: AxiosResponse) => {
  const res = response.data;
  if (res.code != 200) {
    message.error(res.message);
    return Promise.reject(new Error(res.message));
  }
  return response.data;
});

export default http;
