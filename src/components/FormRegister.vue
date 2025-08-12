<script setup lang="ts">
  import Input from './ui/Input.vue'
  import Button from './ui/Button.vue'
  import { RegisterSchema } from '../validation/user'
  import { useField, useForm } from 'vee-validate';
  import api from '../lib/axios/user'
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import Toaster from './Toaster.vue'
  
  const router = useRouter()
  const isLoading = ref<boolean>(false)
  const isOpenToaster = ref<boolean>(false)
  const message = ref<string>("")
  const failed = ref<boolean>(false)
  
  const { handleSubmit } = useForm({
    validationSchema: RegisterSchema()
  })
  
  const {value: name, errorMessage: nameErr} = useField("name")
  const {value: email, errorMessage: emailErr} = useField("email")
  const {value: password, errorMessage: passwordErr} = useField("password")
  const {value: confirmPassword, errorMessage: confirmPasswordErr} = useField("confirmPassword")
  
  const onSubmit = handleSubmit(async (value: any) => {
    isLoading.value = true
    try {
      const res = await api.create(value)
      console.log(res)
      message.value = "success create account"
      isOpenToaster.value = true
      router.push("/auth/login")
    } catch(e) {
      console.log(e)
      message.value = "failed create account"
      failed.value = true
      isOpenToaster.value = true
    } finally {
      isLoading.value = false
    }
  })
  
  const openToaster = () => {
   isOpenToaster.value = false
  }
</script>

<template>
   <div class="w-full md:w-100 mx-auto">
     <div class="text-center mb-4">
       <h3 class="font-semibold text-2xl">Create an account</h3>
     </div>
     <form @submit.prevent="onSubmit" class="">
       <Input type="text" id="name" label="Name" placeholder="Name" v-model="name" :errMsg="nameErr" />
       <!--<span>{{ nameErr }}</span>-->
       <Input type="email" id="email" label="Email" placeholder="Enter your email" v-model="email" :errMsg="emailErr" />
       <Input type="password" id="password" label="Password" placeholder="Enter your password" v-model="password" :errMsg="passwordErr" />
       <Input type="password" id="confirmPassword" label="Confirm password" placeholder="Enter your confirm password" v-model="confirmPassword" :errMsg="confirmPasswordErr" />
       <Button type="submit" class="mt-5" >{{ isLoading ? "Loading...": "Create an account"}}</Button>
    </form>
    <div class="py-4 text-center">
      <p>
        Don't have an account?
        <router-link to="/auth/login" class="font-medium text-teal-500 hover:underline active:underline">Sign in</router-link>
      </p>
      <Toaster v-if="isOpenToaster" @openToaster="openToaster" :message="message" :failed="failed" />
    </div>
   </div>
</template>