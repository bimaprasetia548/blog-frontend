<script setup lang="ts">
  const props = defineProps<{
    name: string,
    image: string | null
    size?: string
  }>()
  

  function sliceName (name: string) {
    return name.slice(0,1).toUpperCase()
  }
  
</script>

<template> 
   <div class="">
      <div v-if="!props.image || props.image === ''"  class="flex justify-center items-center rounded-full bg-slate-200 border" :class="size || 'w-10 h-10'">
        <p class="font-bold">{{sliceName(props.name)}}</p>
       </div>
     <img v-else :src="props.image" class="w-10 h-10  object-cover rounded-full"/>
    </div>
  
</template>