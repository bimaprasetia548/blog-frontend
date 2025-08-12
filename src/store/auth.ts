import { defineStore } from 'pinia';
import axios from 'axios';

export const useAuthStore = defineStore("tokenId", {
  state: () => {
    return { accessToken: null as string | null }
  },
  actions: {
    setAccessToken(token: string | null) {
      this.accessToken = token
    },
    async tryToRestoreSession() {
     try {
       const res = await axios.get("http://localhost:3000/api/users/refresh", {
        withCredentials: true
       });
       
       this.setAccessToken(res.data.data);
     } catch(e) {
       this.setAccessToken(null);
     }
    }
  },
  getters: {
      getAccessToken: (state) => state.accessToken
  }
});