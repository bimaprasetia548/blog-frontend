<script setup lang="ts">
  //import { onMounted } from 'vue'
  import { formatTime } from '../utils/formatTime'
  import { limitedContent } from '../utils/limitedContent'
  import { useRouter } from "vue-router"
  import ImageProfile from './ImageProfile.vue'
  
  const props = defineProps<{image: string, data: any}>()
  
  const router = useRouter()
  
  
 // onMounted(() => console.log(props.data))
</script>

<template>
 <div class="pb-4 mt-4" @click="router.push(`/${props.data.slug}`)">
   <div class="" style="">
     <img :src="props.image" class="" alt="...">
      <div class="mt-2 px-2">
       <h3 class="text-2xl font-bold">{{props.data.title}}</h3>
       <div class="mt-2" v-html="limitedContent(props.data.content)"></div>
       
       <div class="mt-4 rounded-full bg-slate-200 py-2 px-3 w-fit mb-5 text-sm">
         <p>{{props.data.category.name}}</p>
       </div>
       
       <div class="flex gap-2 items-center mt-4 text-slate-600 text-sm">
           
           <ImageProfile :image="props.data.author.image" :name="props.data.author.name"/>
           
           <p class="">{{props.data.author.name}}</p>
           <span class="">|</span>
           <p class="">{{formatTime(props.data.createdAt)}}</p>
       </div>
      </div>
    </div>
   </div>
</template>
