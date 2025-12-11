<template>
  <transition name="toast">
    <div v-if="isOpen" 
         class="fixed top-24 right-4 z-[100] flex items-center p-4 w-full max-w-xs bg-white rounded-2xl shadow-2xl border border-gray-100 transform transition-all duration-300"
         :class="type === 'success' ? 'border-l-4 border-l-green-500' : 'border-l-4 border-l-red-500'">
      
      <div class="inline-flex items-center justify-center flex-shrink-0 w-10 h-10 rounded-xl"
           :class="type === 'success' ? 'text-green-500 bg-green-100' : 'text-red-500 bg-red-100'">
        
        <svg v-if="type === 'success'" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
        
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </div>

      <div class="ml-3 text-sm font-bold text-gray-800">{{ message }}</div>
      
      <button @click="$emit('close')" class="ml-auto -mx-1.5 -my-1.5 bg-white text-gray-400 hover:text-gray-900 rounded-lg focus:ring-2 focus:ring-gray-300 p-1.5 hover:bg-gray-100 inline-flex h-8 w-8">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </button>
    </div>
  </transition>
</template>

<script setup>
import { defineProps } from 'vue';

defineProps({
  isOpen: Boolean,
  message: String,
  type: String
});
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>