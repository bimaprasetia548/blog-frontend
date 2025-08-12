<script setup lang="ts">
  import { onMounted } from 'vue'
  const props = defineProps<{
    message: string,
    failed?: boolean
  }>()
  
 const emit = defineEmits<{
   (e: "openToaster"): void
 }>()
 
 onMounted(() => {
    setTimeout(() => {
       emit("openToaster")
     }, 3000)
 })
</script>

<template>
  <div class="fixed top-2 left-2 rounded shadow bg-green-100" :class="{ 'bg-red-100' : failed }">
   <div class="w-[350px] h-10 px-3 flex items-center justify-between">
     <div class="flex gap-4">
      <i v-if="failed" class="bi bi-exclamation-circle-fill text-red-700"></i>
      <i v-else class="bi bi-check-circle-fill text-green-700"></i>
      <p class="text-green-700" :class="{ 'text-red-700' : failed }">{{props.message}}</p>
     </div>

    <button type="button" class="" @click="emit('openToaster')"><i class="bi bi-x-lg"></i></button>
   </div>
   <div class="w-full h-1 bg-green-700 bar" :class="{ 'bg-red-700' : failed }"></div>
  </div>
</template>

<style scoped>
  .bar {
   animation: length 3s linear forwards;
  }
  
  @keyframes length {
   from {
     width: 100%;
   }
   to {
     width: 0;
   }
  }
</style>


