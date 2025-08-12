<template>
  <div v-if="editor" class="flex gap-2 w-full mt-4 p-2 flex-wrap">
    <button type="button" class="dropdown-item"  @click="editor.chain().focus().toggleHeading({ level: 1 }).run()" :class="{ 'is-active': editor.isActive('heading', { level: 1 }) }" >H1</button>
    
    <button type="button" class="dropdown-item"  @click="editor.chain().focus().toggleHeading({ level: 2 }).run()" :class="{ 'is-active': editor.isActive('heading', { level: 2 }) }" >H2</button>
    
    <button type="button" class="dropdown-item"  @click="editor.chain().focus().toggleHeading({ level: 3 }).run()" :class="{ 'is-active': editor.isActive('heading', { level: 3 }) }" >H3</button>
    
     <button type="button" @click="editor.chain().focus().setParagraph().run()" :class="{ 'is-active': editor.isActive('paragraph') }"
        ><i class="bi bi-paragraph"></i></button>
        
     <button type="button" @click="editor.chain().focus().toggleBold().run()" :class="{ 'is-active': editor.isActive('bold') }" ><i class="bi bi-type-bold"></i></button>
     
     <button type="button" @click="editor.chain().focus().toggleItalic().run()" :class="{ 'is-active': editor.isActive('italic') }"
        ><i class="bi bi-type-italic"></i></button>
        
     <button type="button" @click="editor.chain().focus().toggleUnderline().run()" :class="{ 'is-active': editor.isActive('underline') }"><i class="bi bi-type-underline"></i></button>
        
     <button type="button" @click="setLink()" :class="{ 'is-active': editor.isActive('link') }"><i class="bi bi-link"></i></button>
     <button type="button"  @click="editor.chain().focus().toggleBulletList().run()" :class="{ 'is-active': editor.isActive('bulletList') }"
        ><i class="bi bi-list-ul"></i></button>
        
     <button type="button"  @click="editor.chain().focus().toggleOrderedList().run()" :class="{ 'is-active': editor.isActive('orderedList') }"
        ><i class="bi bi-list-ol"></i></button>
   </div>
    <editor-content :editor="editor" />
</template>

<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import {useEditor, EditorContent } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'

const emit = defineEmits<{
  (e: "getContentValue" , value: string): void
 }>()

const editor = useEditor({
    content: "",
    extensions: [StarterKit],
    editorProps: {
      attributes: {
        class: 'p-2 border focus:border-teal-500 focus:outline-2 focus:outline-teal-500 rounded',
       }
    },
    onUpdate: ({ editor }) => {
     emit("getContentValue",editor.getHTML())
    },
  })

function setLink() {
      const previousUrl = editor.value?.getAttributes('link').href
      const url = window.prompt('URL', previousUrl)

      // cancelled
      if (url === null)  return
      // empty
      if (url === '') {
        editor.value?.chain().focus().extendMarkRange('link').unsetLink().run()

        return
      }

      // update link
      editor.value?.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
    }
  
onBeforeUnmount(() => {
  editor.value?.destroy()
})

</script>


<style scoped>
  .is-active {
   color: blue;
  }
  
  button {
   border: none;
   padding: 4px 10px;
   font-weight: 600;
   border-radius: 5px;
  }
  
  button i {
    font-size: 1.25rem;
  }
</style>