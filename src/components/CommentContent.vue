<script setup lang="ts">
  import { formatTime } from '../utils/formatTime'
  import { useUserStore } from '../store/user'
  import api from '../lib/axios/comment'
  import { ref, onMounted, watch } from 'vue'
  import CommentSkeleton from './skeleton/CommentSkeleton.vue'
  import ModalDelete  from './modal/Modal.vue'
  
  type ReplyComment = {
      id: number,
      content: string,
      parentId: number,
      postId: number,
      createdAt: string,
      userId: number,
      user: {
         id: number,
         name: string,
         image: string | null 
      }
  }
  
  const props = defineProps<{ data: any }>()
  const emit = defineEmits<{
   (e: "reply", value: {name: string, parentId: number}): void,
   (e: "getComments"): void
  }>()
  const userStore = useUserStore()
  const replies = ref<ReplyComment[]>([])
  const isShowReply = ref<boolean>(false)
  const isLoading = ref<boolean>(false)
  const isLoadingModal = ref<boolean>(false)
  const isOpenModalDelete = ref<boolean>(false)
  const count = ref<number>(0)
  const offset = ref<number>(0)
  const commentId = ref<number>(0)
  
  function sliceName (name: string) {
    return name.slice(0,1).toUpperCase()
  }
  
  async function getCommentsReply (id: number) {
   isLoading.value = true
   const limit = 1;
    try {
      const res = await api.getCommentByParentId(id, limit, offset.value);
      replies.value = [...replies.value,...res.data.data]
      isShowReply.value = true
      count.value = count.value - limit
      offset.value += limit
    } catch(e) {
     console.log(e)
    } finally {
     isLoading.value = false
    }
  }
  
  function hideReply () {
   replies.value = []
   isShowReply.value = false
   isLoading.value = false
   offset.value = 0
   count.value = props.data._count.replies
  }
  
  onMounted(() => {
   count.value = props.data._count.replies
   //console.log(props.data)
   
  })
  
  function openModalDelete (id: number) {
   isOpenModalDelete.value = !isOpenModalDelete.value
   commentId.value = id
  }
  
  async function handleDeleteComment () {
    isLoadingModal.value = true
    try {
      const res = await api.deleteComment(commentId.value)
      console.log(res.data)
    } catch(e) {
      console.log(e)
    } finally {
      isLoadingModal.value = false
      //replies.value = []
      replies.value = replies.value.filter(e => e.id !== commentId.value)
      emit("getComments")
      isOpenModalDelete.value = false
    }
  }
  
  watch(replies, (r) => {
    console.log(r)
  })
</script>

<template>
  <div class="border-b border-slate-200 pb-4">
    <div class="py-8 rounded ">
      <div class="flex justify-between items-center">
       <div class="flex gap-2 items-center mb-3">
        <div class="flex justify-center items-center w-10 h-10 rounded-full bg-slate-200 border">
          <p class="font-bold">{{sliceName(props.data.user.name)}}</p>
        </div>
         <p>{{props.data.user.name}}</p>
         <p>.</p>
         <p class="text-slate-600">{{formatTime(props.data.createdAt)}}</p>
       </div>
      </div>

      <div class="pl-1">
        <p>{{props.data.content}}</p>
      </div>
      <div class="pl-1 mt-3 flex gap-4">
        <p class="underline" @click="emit('reply', {name: props.data.user.name, parentId: props.data.id})">Reply</p>
        <button v-if="userStore.userId === props.data.user.id" class="text-red-500" @click="openModalDelete(props.data.id)">Delete</button>
      </div>
    </div>
    
    <!--replies comments-->
    <div v-if="isShowReply" v-for="item in replies" :key="item.id" class="pl-10">
     <div class="py-4 rounded">
      <div class="flex justify-between items-center">
       <div class="flex gap-2 items-center mb-3">
        <div class="flex justify-center items-center w-10 h-10 rounded-full bg-slate-200 border">
          <p class="font-bold">{{sliceName(item.user.name)}}</p>
        </div>
         <p>{{item.user.name}}</p>
         <p>.</p>
         <p class="text-slate-600">{{formatTime(item.createdAt)}}</p>
       </div>
      </div>

      <div class="pl-1">
        <p>{{item.content}}</p>
      </div>
      <div class="pl-1 mt-3 flex gap-4">
        <p class="underline" @click="emit('reply', {name: item.user.name, parentId: data.id})">Reply</p>
        <button v-if="userStore.userId === item.user.id" class="text-red-500" @click="openModalDelete(item.id)">Delete</button>
      </div>
     </div>
    </div>
    <div v-if="count > 0" class="text-center text-gray-700 text-sm font-medium" @click="getCommentsReply(props.data.id)">
        <button type="button">View {{count}} replies</button>
    </div>
    <div v-else-if="count === 0 && props.data._count.replies > 0" class="text-center text-gray-700 text-sm font-medium" @click="hideReply">
        <button type="button">Hide replies</button>
    </div>
    <div v-if="isLoading">
      <CommentSkeleton />
    </div>
    <ModalDelete v-if="isOpenModalDelete" @close="isOpenModalDelete = !isOpenModalDelete" @ok="handleDeleteComment()" type="Delete" msg="delete" :isLoading="isLoadingModal"/>
   </div>
</template>