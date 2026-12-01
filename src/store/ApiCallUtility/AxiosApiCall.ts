import axios from "axios";
import { API_Base_URL } from "../../constants/api";
import { getCookie } from "../../lib/CookiesHealper";

const Api_Axios_Get_Request_Creater = axios.create({
  baseURL: API_Base_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Attach Bearer token from cookies to every request
Api_Axios_Get_Request_Creater.interceptors.request.use((config) => {
  const token = getCookie("auth_token");
  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }
  return config;
});

export const Api_Get_Call = async (Endpoint: string, queryAsJSON) => {
  try {
    return await Api_Axios_Get_Request_Creater.get(Endpoint, {
      params: queryAsJSON,
    })
      .then((res) => {
        return res;
      })
      .catch((error) => {
        //   console.error("API call failed:", error);
        //   const errorMessage: AxiosError = error;
        //   console.log(errorMessage.response?.status);

        // Handle specific error cases
        //   if (error.response.status === 401) {
        //     // Unauthorized
        //   } else if (error.response.status === 404) {
        //     // Not found
        //   }
        return error;
      });
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};

export const Api_Post_Call = async (Endpoint: string, queryAsJSON: {}) => {
  try {
    return await Api_Axios_Get_Request_Creater.post(Endpoint, queryAsJSON)
      .then((res) => {
        return res;
      })
      .catch((error) => {
        //   console.error("API call failed:", error);
        //   const errorMessage: AxiosError = error;
        //   console.log(errorMessage.response?.status);

        // Handle specific error cases
        //   if (error.response.status === 401) {
        //     // Unauthorized
        //   } else if (error.response.status === 404) {
        //     // Not found
        //   }
        return error;
      });
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};
