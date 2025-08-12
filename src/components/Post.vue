<script setup lang="ts">
  import { useRoute } from 'vue-router'
  import { ref, onMounted, watch } from 'vue'
  import { formatTime } from '../utils/formatTime'
  import api from '../lib/axios/post'
  import Comment from './Comment.vue'
  import ImageProfile from './ImageProfile.vue'
  
  const route = useRoute()
  
  type Author = {
    id: number,
    name: string,
    image: string | null
   }
   
   type Data = {
    id: number,
    title: string,
    content: string,
    createdAt: string,
    image: string,
    author: Author
    category: { name: string }
   }
  
  const data = ref<Data>({
    id: 0,
    title: "",
    content: "",
    createdAt: "",
    image: "<p></p>",
    author: { id: 0,  name: "", image: null },
    category: { name: "" }
  })
  
  onMounted( async () => {
    const slug = route.params.detail
    try {
      const res = await api.getDetail(slug)
      data.value = res.data.data
    } catch(e) {
     console.log(e)
    }
    
  })
  
  watch(data, (val) => {
    console.log(val)
  })
</script>

<template>
  <div v-if="data.id !== 0" class="px-5 mt-8">
    <div class="mb-8">
      <h1 class="text-3xl text-center font-bold">{{data.title}}</h1>
    </div>
     <div class="flex justify-center items-center gap-2 my-4 px-4">
         <div class="flex items-center gap-2">
           <ImageProfile :image="data.author.image" :name="data.author.name" />
           
           <p class="">{{data.author.name}}</p>
         </div>
         <p class="">|</p>
         <p class="text-slate-600 font-medium fs-small">{{formatTime(data.createdAt)}}</p>
      </div>
      <div class="flex justify-center overflow-hidden">
        <img :src="data.image" class="" alt="...">
      </div>
     <div class="pb-10 not-reset" v-html="data.content">
     </div>
     <Comment :postId="data.id"/>
  </div>
</template>

<style scoped>
  .not-reset :is(*) {
    all: revert;
  }
</style>