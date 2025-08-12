<script setup lang="ts">
  const props = defineProps<{
   type: string,
   label: string,
   placeholder: string,
   errMsg?: string,
   id?: string
  }>();
  
  const model = defineModel();
</script>

<template>
  <div class="mb-3 flex flex-col gap-1">
    <label :for="props.id" class="form-label font-medium" >{{ props.label }}</label>
    <input :type="props.type" class="py-2 px-3 border rounded " :id="props.id" :placeholder="props.placeholder" v-model="model" :class="props.errMsg ? 'border-red-500 focus:outline outline-red-500 focus:outline-red-500 focus:border-red-500' : 'focus:outline-2 focus:border-teal-500 focus:outline-teal-500' " >
    <span v-if="props.errMsg" class="text-red-500 text-[.8rem]">{{ props.errMsg }}</span>
  </div>
</template>