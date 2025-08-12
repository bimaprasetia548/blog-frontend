<script setup lang="ts">
  import Input from './ui/Input.vue'
  import Button from './ui/Button.vue'
  import { LoginSchema } from '../validation/user'
  import { useField, useForm } from 'vee-validate';
  import api from '../lib/axios/user'
  import { ref } from 'vue'
  import { useRouter} from 'vue-router'
  import Toaster from './Toaster.vue'
  import { useAuthStore } from '../store/auth'
  
  const isLoading = ref<boolean>(false)
  const isOpenToaster = ref<boolean>(false)
  const message = ref<string>("")
  const failed = ref<boolean>(false)
  
  const router = useRouter()
  const store = useAuthStore()
  
  const { handleSubmit } = useForm({
     validationSchema: LoginSchema()
  })
  
  const {value: email, errorMessage: emailErr} = useField("email")
  const {value: password, errorMessage: passwordErr} = useField("password")
  
  const onSubmit = handleSubmit(async (value: any) => {
    isLoading.value = true
    try {
      const res = await api.login(value)
      store.setAccessToken(res.data.data)
      router.push("/")
    } catch(e) {
      console.log(e)
      message.value = "email or password wrong"
      failed.value = true
    } finally {
      isOpenToaster.value = true
      isLoading.value = false
    }
  })
  
  const openToaster = () => {
    isOpenToaster.value = false
  }
  
</script>

<template>
   <div class="w-full  md:w-100 mx-auto">
     <div class="text-center mb-4">
      <h3 class="mb-2 font-semibold text-[1.5rem]">Sign in</h3>
       <p class="text-slate-600">Enter your email and password to access your account</p>
     </div>
     <form @submit.prevent="onSubmit" class="mb-3">
      <Input type="email" label="Email" placeholder="Enter your email" v-model="email" :errMsg="emailErr" />
      <Input type="password" label="Password" placeholder="Enter your password" v-model="password" :errMsg="passwordErr" />
      <Button type="submit" :class="{'opacity-50' : isLoading}" class="mt-5">{{isLoading ? "Loading..." : "Login" }}</Button>
    </form>
    <div class="py-4 text-center">
      <p>
        Don't have an account?
        <routerLink to="/auth/register" class="text-teal-500 font-medium hover:underline active:underline">Sign up</routerLink>
      </p>
    </div>
    <Toaster v-if="isOpenToaster" @openToaster="openToaster" :message="message" :failed="failed" />
   </div>
</template>

<style scoped>
  .opacity {
    opacity: .7;
  }
</style>