<script setup lang="ts">
  const emit = defineEmits<{
   (e: "close"): void,
   (e: "logout"): void
  }>()
  
  const props = defineProps<{
    isOpen: boolean,
    token: string | null
  }>()
</script>

<template>
  <div class="md:hidden bg-slate-50 fixed top-0 left-0 w-full scale-y-0 z-20 transition duration-300 origin-top h-screen" :class="{'scale-y-100' : props.isOpen}">
     <div class="w-full flex justify-end px-5 mt-4 mb-4" @click="emit('close')">
       <i class="bi bi-x-lg text-2xl"></i>
     </div>
      <ul class="flex gap-5 flex-col items-center text-2xl">
        <li class="" @click="emit('close')">
          <router-link class="" aria-current="page" to="/">Home</router-link>
        </li>
        <li class="" @click="emit('close')">
          <router-link class="" to="#">Services</router-link>
        </li>
        <li class="" @click="emit('close')">
          <router-link class="" to="#">Contact</router-link>
        </li>
        <li class="" @click="emit('close')">
          <router-link class="" to="/create-post">Write</router-link>
        </li>
        <li class="text-teal-500" @click="emit('close')">
         <router-link v-if="!token" to="/auth/login" class="">Login</router-link>
         <button v-else @click="emit('logout')" class="text-teal-500 font-medium">Logout</button>
        </li>
      </ul>
    </div>
</template>