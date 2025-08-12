<script setup lang="ts">
  import { useAuthStore } from '../store/auth'
  import api from '../lib/axios/user'
  import MobileNav from './MobileNav.vue'
  import { ref, onMounted } from 'vue'
  import { useRouter } from 'vue-router'
  import ModalLogout from './modal/Logout.vue'
  import { useUserStore } from '../store/user'
  import ImageProfile from './ImageProfile.vue'
  
  const store = useAuthStore()
  const router = useRouter()
  const userStore = useUserStore()
  const isOpenMobileNav = ref<boolean>(false)
  const isOpenModalLogout = ref<boolean>(false)
  const isOpenDropdown = ref<boolean>(false)
  
  function openModalLogout() {
    isOpenModalLogout.value = !isOpenModalLogout.value
  }
  
  async function logout() {
     try {
       const res = await api.logout()
       console.log(res)
       store.setAccessToken(null)
       userStore.clearUser()
     } catch(e) {
      console.log(e)
     }
     isOpenModalLogout.value = !isOpenModalLogout.value
  }
  
  function closeMobileNav() {
    isOpenMobileNav.value = !isOpenMobileNav.value
  }
  
  
  onMounted(() => {
    userStore.fetchUser();
  })
  
  function openDropdown () {
   isOpenDropdown.value = !isOpenDropdown.value
  }
  

</script>

<template>
  <nav class="container px-5 mx-auto h-15">
  <div class="flex justify-between items-center h-full">
    <a class="" href="#">Blog</a>
    <div class="hidden md:block" id="navbarNav">
      <ul class="flex gap-5">
        <li class="">
          <router-link class="" aria-current="page" to="/">Home</router-link>
        </li>
        <li class="">
          <router-link class="" to="#">Services</router-link>
        </li>
        <li class="">
          <router-link class="" to="#">Contact</router-link>
        </li>
        <li class="">
          <router-link class="" to="/create-post">Write</router-link>
        </li>
        <li class="lg:hidden">
         <router-link to="/auth/login" class="">Login</router-link>
        </li>
      </ul>
    </div>
    <router-link v-if="!store.getAccessToken" to="/auth/login" class="text-teal-500 font-medium hidden md:block">Login</router-link>
    
    <!--profile dropdown-->
    <div v-else class="relative">
     <div @click="openDropdown">
       
       <ImageProfile :image="userStore.image" :name="userStore.name" size="w-8 h-8"/>
       
     </div>
      <div v-if="isOpenDropdown" class="shadow w-44 py-4 px-4 rounded flex flex-col gap-3 absolute right-0 bg-slate-50 top-10">
        
         <div class="flex gap-3 items-center border-b pb-2" @click="() => {
             openDropdown()
             router.push('/profile')
             }">
             
          <ImageProfile :image="userStore.image" :name="userStore.name" />
          
          <div class="flex flex-col gap-1">
            <span>{{userStore.name}}</span>
            <span class="text-sm text-slate-700">View profile </span>
          </div>
         </div>
      
        <div class="flex gap-2" @click="openDropdown">
          <i class="bi bi-box-arrow-right font-bold"></i>
          <button  @click="openModalLogout" class="text-teal-500 font-medium">Log Out</button>
        </div>
      </div>
    </div>

    <!--hamburger menu-->
    <button @click="isOpenMobileNav = true" class="md:hidden"><i class="bi bi-list text-2xl"></i></button>
    
    <MobileNav :isOpen="isOpenMobileNav" @close="closeMobileNav" @logout="openModalLogout" :token="store.getAccessToken"/>
  </div>
  </nav>
  <ModalLogout v-if="isOpenModalLogout" @close="openModalLogout" @ok="logout"/>
</template>



