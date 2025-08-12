import axios from "axios";
import { useAuthStore } from "../../store/auth";
import { useUserStore } from '../../store/user';


const instance = axios.create({
  baseURL: 'http://localhost:3000/api/',
  timeout: 1000,
  withCredentials: true
});


instance.interceptors.request.use(function (config) {
    const store = useAuthStore();
    const token = store.getAccessToken;
    if(token) {
      config.headers['Authorization'] = "Bearer " + token;
    }
    return config;
  }, function (error) {
    // Do something with request error
    return Promise.reject(error);
  },
);

// Add a response interceptor
instance.interceptors.response.use(function onFulfilled(response) {

    return response;
  }, async function onRejected(error) {
    if(error.response.status === 401) {
       const store = useAuthStore();
       const userStore = useUserStore();
      try {
       const res = await axios.get("http://localhost:3000/api/users/refresh", {
        withCredentials: true
       });
        //console.log(res);
        const token = res.data.data;
        error.config.headers["Authorization"] = `Bearer ${token}`;
        store.setAccessToken(token);
      } catch(e) {
        console.log(e)
        console.log("saya sudah logout otomatis")
        userStore.clearUser()
        store.setAccessToken(null);
        return Promise.reject(error);
      }
    }
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    return Promise.reject(error);
  });



export default instance;