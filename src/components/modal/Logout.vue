<script setup lang="ts">
  import Button from '../ui/Button.vue'
  const emit = defineEmits<{
    (e: "close"): void,
    (e: "ok"): void,
  }>()

</script>

<template>
   <div class="fixed top-0 left-0 min-h-screen w-full flex justify-center items-center animate-wiggle">
     <div class="w-80 shadow text-center bg-slate-50 rounded py-4 px-4">
       <h3 class="font-semibold text-2xl mb-2">Log Out</h3>
       <p>Are you sure you want to logout?</p>
       <div class="flex flex-col gap-3 mt-6">
         <Button type="button" class="rounded-3xl" className="bg-red-600" @click="emit('ok')">Log Out</Button>
         <Button type="button" className="bg-slate-400 rounded-3xl" @click="emit('close')">Back</Button>
       </div>
     </div>
   </div>
</template>