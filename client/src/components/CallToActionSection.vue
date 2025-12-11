<template>
  <section class="max-w-screen-xl mx-auto px-4 lg:px-8 mt-20 md:mt-32 mb-20">
    
    <div class="bg-gradient-to-r from-indigo-700 to-purple-600 
                p-8 md:p-12 lg:p-16 rounded-[40px] shadow-2xl text-white 
                flex flex-col md:flex-row items-center justify-between">
      
      <div class="mb-8 md:mb-0 md:w-3/5">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
          Хотите к нам присоединиться?
        </h2>
        <p class="text-lg md:text-xl text-indigo-200 mt-2">
          Пишите, обсудим детали
        </p>
      </div>

      <div class="bg-white text-gray-900 rounded-3xl p-4 md:p-6 shadow-xl 
                  w-full md:w-auto flex flex-col items-center">
        
        <p class="text-xl md:text-2xl font-bold mb-3 whitespace-nowrap">
          antonb2b@1fit.app
        </p>
        
        <button 
          @click="copyEmail('antonb2b@1fit.app')"
          :class="[
            copyMessage ? 'bg-green-600' : 'bg-indigo-600 hover:bg-indigo-700',
            'text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-colors whitespace-nowrap text-lg w-full'
          ]">
          {{ copyMessage || 'Скопировать почту' }}
        </button>
      </div>
      
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';

const copyMessage = ref('');

// копирования email 
const copyEmail = (email) => {
  if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email)
        .then(() => {
          copyMessage.value = 'Email скопирован!';
          setTimeout(() => {
            copyMessage.value = '';
          }, 3000);
        })
        .catch(() => {
          copyMessage.value = 'Ошибка копирования!';
          setTimeout(() => {
            copyMessage.value = '';
          }, 3000);
        });
  } else {
      // Fallback для старых браузеров
      const textArea = document.createElement("textarea");
      textArea.value = email;
      textArea.style.position = "fixed";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
          document.execCommand('copy');
          copyMessage.value = 'Email скопирован!';
      } catch (err) {
          copyMessage.value = 'Ошибка копирования!';
      }
      document.body.removeChild(textArea);
      setTimeout(() => {
        copyMessage.value = '';
      }, 3000);
  }
};
</script>

<style scoped>

</style>