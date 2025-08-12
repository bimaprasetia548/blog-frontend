<script setup lang="ts">
  import Editor from './TextEditor.vue'
  import Button from './ui/Button.vue'
  import Input from './ui/Input.vue'
  import UploadImage from './UploadImage.vue'
  import { ref, onMounted } from 'vue'
  import api from '../lib/axios/post'
  import apiSevice from '../lib/axios/category'
  import Toaster from './Toaster.vue'
  
  type Category = {
    id: number,
    name: string,
    slug: string
  }
  const content = ref<string>("")
  const title = ref<string>("")
  const image = ref<string>("")
  const categoryOption = ref<string>("")
  const categories = ref<Category[]>([])
  const isLoading = ref<boolean>(false)
  const isOpenToaster = ref<boolean>(false)
  const failed = ref<boolean>(false)
  const message = ref<string>("")
  
  function getContent(value: string) {
    content.value = value
  }
  
  function getImage(value: string) {
    image.value = value
  }
  
  onMounted( async () => {
    try {
      const res = await apiSevice.getAll()
      categories.value = res.data.data
    } catch(e) {
     console.log(e)
    }
  })
  
  const handleSubmit = async () => {
    isLoading.value = true
    const data = {
      title: title.value,
      image: image.value,
      content: content.value,
      categoryId: Number(categoryOption.value)
    }
    
    if(content.value === "" || image.value === "" || title.value === "" || categoryOption.value === "") {
      message.value = "data tidak boleh kosong"
      failed.value = true
      isOpenToaster.value = true
      isLoading.value = false
      return
     } 
    
    try {
     const res = await api.create(data)
     console.log(res.data)
     message.value = "success add post"
     isOpenToaster.value = true
     isLoading.value = false
    } catch(e) {
      console.log(e)
      message.value = "failed add post"
      failed.value = true
      isOpenToaster.value = true
      isLoading.value = false
    } finally {
      isLoading.value = false
      setTimeout(() => {
        isOpenToaster.value = false
      }, 3000)
    }
  }
  
  function openToaster() {
    isOpenToaster.value = false
  }
</script>

<template>
  <div class="py-5 px-3 ">
    <h3 class="mb-4 text-2xl font-bold text-center">Create blog post</h3>
    <form @submit.prevent="handleSubmit">
    <div class="mb-3">
      <UploadImage @getImage="getImage" />
    </div>
    <div>
      <Input type="text" placeholder="title" label="Title" v-model="title" />
      <div class="mb-3">
        <label class="input-group-text mb-2 font-medium" for="inputGroupSelect02">Category</label>
        <select class="w-full py-2 px-3 border focus:border-teal-500 focus:outline-2 focus:outline-teal-500 rounded" v-model="categoryOption" id="inputGroupSelect02">
          <option v-for="item in categories" :value="item.id">{{item.name}}</option>
        </select>
      </div>
      <div class="not-reset">
        <Editor @getContentValue="getContent" />
      </div>
      <Button type="submit" class="mt-2" :class="{'opacity-50' : isLoading}" >{{isLoading ? "Loading..." : "Publish"}}</Button>
    </div>
    </form>
    <Toaster v-if="isOpenToaster" @openToaster="openToaster" :message="message" :failed="failed" />
  </div>
</template>

<style scoped>
  .not-reset :is(h1, h2, h3, h4, ul, ol, a) {
    all: revert;
  }
</style>