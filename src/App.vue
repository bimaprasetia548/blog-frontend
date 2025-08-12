<script setup lang="ts">
  import Navbar from './components/Navbar.vue'
  import Footer from './components/Footer.vue'
  import { useRoute } from 'vue-router'
  import { onMounted } from 'vue'
  import { useAuthStore } from './store/auth'
  
  const route = useRoute()
  const store = useAuthStore()
  
  onMounted(() => {
    store.tryToRestoreSession()
  })
  

</script>

<template>
 <div class="container mx-auto">
   <Navbar v-if="route.path.split('/')[1] !== 'auth'" />
   <div class="max-content mx-auto">
     <RouterView />
   </div>
   <Footer v-if="route.path.split('/')[1] !== 'auth'" />
 </div>
</template>

<style scoped>
  .max-content {
    max-width: 1100px;
  }
</style>
