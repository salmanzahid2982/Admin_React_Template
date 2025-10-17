import axios from "axios";

const BASEURL = process.env.REACT_APP_API_URL

const customAxios = (contentType:any, dispatch?:any) => {
  const axiosInstance = axios.create({
    baseURL: BASEURL,
    headers: { "Content-Type": contentType },
  });

  axiosInstance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers["Authorization"] = `${token}`;
      }
      
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  axiosInstance.interceptors.response.use(
    (response) => {
      return response;
    },
    async (error) => {
      const { config, response: { status } } = error;
      const originalRequest = config;
      return Promise.reject(error);
    }
  );
  return axiosInstance;
};

export { customAxios };
