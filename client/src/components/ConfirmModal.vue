<template>
  <transition name="modal-fade">
    <div v-if="isOpen" 
         class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
         @click.self="cancel">
      
      <div class="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 transform transition-all scale-100 relative overflow-hidden">
        
        <div class="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-red-100 rounded-full blur-2xl opacity-50"></div>

        <div class="flex flex-col items-center text-center relative z-10">
          
          <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-500">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
          </div>

          <h3 class="text-xl font-bold text-gray-900 mb-2">
            {{ title || 'Вы уверены?' }}
          </h3>
          
          <p class="text-gray-500 text-sm mb-6">
            {{ message }}
          </p>

          <div class="flex gap-3 w-full">
            <button @click="cancel" 
                    class="flex-1 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition">
              Отмена
            </button>
            <button @click="confirm" 
                    class="flex-1 py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-lg shadow-red-200 transition transform active:scale-95">
              {{ confirmText || 'Удалить' }}
            </button>
          </div>

        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

defineProps({
  isOpen: Boolean,
  title: String,
  message: String,
  confirmText: String
});

const emit = defineEmits(['close', 'confirm']);

const cancel = () => emit('close');
const confirm = () => emit('confirm');
</script>

<style scoped>
.modal-fade-enter-active, .modal-fade-leave-active { transition: opacity 0.3s ease; }
.modal-fade-enter-from, .modal-fade-leave-to { opacity: 0; }
.modal-fade-enter-active .bg-white, .modal-fade-leave-active .bg-white { transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
.modal-fade-enter-from .bg-white, .modal-fade-leave-to .bg-white { transform: scale(0.9); }
</style>