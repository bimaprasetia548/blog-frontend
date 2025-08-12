<script setup lang="ts">
  import { ref } from 'vue'
  import Button from './ui/Button.vue'
  import api from '../lib/axios/upload'
  import axios from 'axios'
  import Toaster from './Toaster.vue'
  
  const emit = defineEmits<{
    (e: "getImage", value: string): void
  }>()
  
  const selectedFile = ref<File | null>(null)
  const fileUrl = ref<string>("")
  const uploadErr = ref<string>("")
  const isLoading = ref<boolean>(false)
  const isOpenToaster = ref<boolean>(false)
  const failed = ref<boolean>(false)
  const message = ref<string>("")
  
  function onFileChange(e: Event) {
   const target = e.target as HTMLInputElement
   const files = target.files
   if (files && files.length > 0) {
     selectedFile.value = files[0]
     fileUrl.value = URL.createObjectURL(files[0])
   }
  }
  
  
 async function handleUploadClick() {
    isLoading.value = true
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
    const maxSize = 2 * 1024 * 1024
    if(selectedFile.value) {
      if(!allowedTypes.includes(selectedFile.value.type)) {
         uploadErr.value = "file type not allowed"
         return
      } 
      
      if(selectedFile.value.size > maxSize) {
        uploadErr.value = "file terlalu besar"
        return
      }
      
      try {
       const res = await api.upload({fileType: selectedFile.value.type, fileSize: selectedFile.value.size});
       
       const { apiKey, signature, timestamp, cloudName} = res.data.data
       const formData = new FormData()
       formData.append('file', selectedFile.value as File)
       formData.append('folder', "blog/posts")
       formData.append('timestamp', timestamp)
       formData.append('api_key', apiKey)
       formData.append('signature', signature)
       formData.append('eager', 'c_limit,w_800,h_800')
       
       const uploadRes = await axios.post(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, formData);
      message.value = "success upload image"
      isOpenToaster.value = true
      emit("getImage", uploadRes.data.secure_url);
       
      } catch(e) {
        message.value = "failed upload image"
        failed.value = true
        isOpenToaster.value = true
        console.log(e)
      } finally {
       isLoading.value = false
       setTimeout(() => {
         isOpenToaster.value = false
       }, 3000)
      }
      
    }
  }
  
  function openToaster() {
    isOpenToaster.value = false
  }
  
</script>

<template>
 <div class="w-fit">
  <label for="upload">
    <div class="w-[200px] min-h-[150px] overflow-hidden items-center flex justify-center border rounded">
      <span v-if="fileUrl === ''">image</span>
      <input type="file" accept="image/*" id="upload" class="hidden" @change="onFileChange" >
      <div v-if="fileUrl !== '' ">
        <img :src="fileUrl" alt="image" >
      </div>
      </div>
    </label>
    <div class="mt-3 w-[200px]">
      <Button type="button" @click="handleUploadClick" :class="{ btnLoading: isLoading }">{{isLoading ? "Loading..." : "Upload"}}</Button>
    </div>
     <Toaster v-if="isOpenToaster" @openToaster="openToaster" :message="message" :failed="failed" />
  </div>
</template>

<style scoped>
  .btnLoading {
    opacity: .6;
  }
</style>