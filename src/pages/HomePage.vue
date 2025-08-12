<script setup lang="ts">
import Card from '../components/Card.vue'
import Search from '../components/Search.vue'
import api from '../lib/axios/post'
import CardSkeleton from '../components/skeleton/CardSkeleton.vue'
import { ref, onMounted } from 'vue'

type Data = {
  id: number,
  title: string,
  slug: string,
  image: string,
  content: string,
  createdAt: string
  author: {
     id: number,
     name: string,
     image: string | null
  },
  category: { name: string }
}

const datas = ref<Data[]>([])

onMounted(async () => {
 try {
   const res = await api.getAll()
   datas.value = res.data.data
  } catch(e) {
   console.log(e)
  }
})

const skeleton = [1, 2, 3, 4, 5, 6]
</script>

<template>
   <div class="px-5 pb-10">
     <div class="text-center mb-5">
      <h3 class="font-bold text-2xl mb-3">Blogs</h3>
       <Search />
    </div>
    <div class="mt-5">
      <h3 class="font-semibold">All blog posts</h3>
    </div>
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6" >
      <Card v-if="datas.length > 0" v-for="item in datas" :key="item.id" :image="item.image" :data="item"/>
      <CardSkeleton v-else v-for="key in skeleton" :key="key"/>
    </div>
  </div>
</template>
