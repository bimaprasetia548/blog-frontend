import { defineStore } from 'pinia';
import { ref } from 'vue'
import api from '../lib/axios/user';


export const useUserStore = defineStore('user', () => {
  const name = ref<string>("");
  const image = ref<string>("");
  const userId = ref<number>(0)
  const loaded = ref<boolean>(false);
  
  async function fetchUser() {
    if(loaded.value) return
    const cached = localStorage.getItem("user");
    if(cached) {
      const user = JSON.parse(cached);
      name.value = user.name;
      image.value = user.image;
      userId.value = Number(user.userId)
      loaded.value = true;
      return
    }
    try {
      const res = await api.findOne();
      const data = {
        userId: res.data.data.id,
        name: res.data.data.name,
        image: res.data.data.image || ""
      }
      localStorage.setItem("user", JSON.stringify(data))
      name.value = res.data.data.name;
      image.value = res.data.data.image || "";
      userId.value = res.data.data.id
    } catch(e) {
      console.log(e)
    }
  }
  
  function updateUser(newName: string, newImage: string, id: number) {
    userId.value = id;
    name.value = newName;
    image.value = newImage;
    localStorage.setItem("user", JSON.stringify({
      name: newName,
      image: newImage,
      userId: id
    }))
  }
  
  function clearUser() {
    name.value = "";
    image.value = "";
    userId.value = 0
    loaded.value = false;
    localStorage.removeItem("user")
  }
  

  return {
    name, 
    image,
    userId,
    fetchUser,
    updateUser,
    clearUser
  }
})