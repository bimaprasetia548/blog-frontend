<script setup lang="ts">
  const props = defineProps<{
   type: "button" | "submit" | "reset" | undefined,
   className?: string
  }>()
</script>

<template>
     <button :type="props.type" class="rounded py-2 px-3 w-full text-slate-50 font-semibold hover:opacity-70 active:opacity-70" :class="props.className || 'bg-teal-500'"><slot></slot> </button>
</template>