<script setup lang="ts">
  import Button from './ui/Button.vue'
  import CommentContent from './CommentContent.vue'
  import { ref, onMounted } from 'vue'
  import api from '../lib/axios/comment'

  const props = defineProps<{
    postId: number
  }>()
  
  const content = ref<string>("")
  const replyName = ref<string>("")
  const isReply = ref<boolean>(false)
  const comments = ref<[]>([])
  const isLoading = ref<boolean>(false)
  const count = ref<number>(0)
  const parentId = ref<number>(0)
  const inputRef = ref<HTMLInputElement | null>(null)
  const offset = ref<number>(0)
  
  async function handleSubmit () {
   if(content.value !== "") {
     isLoading.value = true
      const data: {
        postId: number,
        content: string,
        parentId?: number
      } = {
        postId: props.postId,
        content: content.value
      }
      if(isReply.value) data.parentId = parentId.value
      try {
        await api.fetchComment(data)
        getComments()
        content.value = ""
        replyName.value = ""
      } catch(e) {
       console.log(e)
      } finally {
        isLoading.value = false
      }
    }
  }
  
  function reply (value: {name: string, parentId: number}) {
    isReply.value = true
    replyName.value = value.name
    content.value = `@${value.name} `
    parentId.value = value.parentId
    focusInput()
  }
  
  async function getComments () {
    try {
      const res = await api.getByPostId(props.postId)
      comments.value = res.data.data.comments
      count.value = res.data.data.count
    } catch(e) {
      console.log(e)
    }
  }

  onMounted(() => {
    getComments()
  })
  
  async function getMoreComments () {
    
  }
  
  function focusInput () {
    inputRef.value?.focus()
  }
</script>

<template>
<div class="py-6 border-t border-slate-300">
    <div class="mb-3">
      <h3 class="font-bold text-xl">comments(<span class="font-medium text-base">{{count}}</span>)</h3>
    </div>
    <div class="pb-4 mb-5">
      <form @submit.prevent="handleSubmit">
        <textarea ref="inputRef" v-model="content" rows="2" class="py-2 px-3 border rounded focus:border-teal-500 focus:outline-2 focus:outline-teal-500 w-full"></textarea>
        <Button type="submit">{{isLoading ? "Loading..." : "Submit"}}</Button>
      </form>

   </div>
   <div v-if="comments.length > 0">
     <CommentContent v-for="(item, index ) in comments" :key="index" @reply="reply" :data="item" @getComments="getComments"/>
     <!--<CommentContent />-->
   </div>

  </div>
</template>