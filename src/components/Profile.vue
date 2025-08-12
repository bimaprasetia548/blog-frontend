<script setup lang="ts">
 // import { ref, onMounted, watch } from 'vue' 
  import { useUserStore } from '../store/user'
  import ImageProfile from './ImageProfile.vue'
  
  const userStore = useUserStore()
  
  
</script>

<template>
  <div class="mt-6">
    <div class="mb-3 px-3 border-b">
     <div class="flex flex-col items-center gap-4 ">

        <ImageProfile :image="userStore.image" :name="userStore.name" size="w-20 h-20" class="text-3xl"/>
        
        <h3 class="text-2xl font-bold">{{userStore.name}}</h3>
     </div>
      <div class="mt-8 mb-2">
        <p>About</p>
      </div>
    </div>
    <div>
    </div>
  </div>
</template>


<style scoped>
</style>