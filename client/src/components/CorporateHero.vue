<template>
  <section class=" mx-auto px-4 mt-20 mb-20">
    
    <div class="bg-black text-white rounded-[40px] overflow-hidden relative min-h-[550px] flex items-center">
      
      <div class="w-full h-full flex items-center justify-between relative z-20 px-8 md:px-16 lg:px-20 py-12">
        
        <div class="w-full md:w-1/2 lg:w-[45%] flex flex-col justify-center">
          
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            Абонементы для компаний
          </h1>
          
          <p class="text-lg md:text-xl text-gray-300 mb-10 max-w-md leading-relaxed">
            Хороший способ позаботиться о здоровье сотрудников, увеличить их продуктивность и повысить ценность работы у вас.
          </p>
          
          <div class="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div class="bg-[#1f2937] text-gray-200 px-6 py-4 rounded-2xl font-mono text-lg border border-gray-700">
              antonb2b@1fit.app
            </div>
            
            <button 
              @click="copyEmail('antonb2b@1fit.app')"
              class="bg-[#4f46e5] hover:bg-[#4338ca] text-white font-bold py-4 px-8 rounded-2xl 
                     shadow-lg transition-all active:scale-95 text-lg w-full sm:w-auto">
              {{ copyMessage || 'Скопировать почту' }}
            </button>
          </div>
          
        </div>
        
        <div class="hidden md:block md:w-1/2 lg:w-[55%]"></div>

      </div>

      <div class="hidden md:block absolute right-0 top-0 h-full w-[55%] z-10">
         <img src="/corporate.png" alt="Сотрудники" 
              class="w-full h-full object-cover object-center">
         <div class="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>
      </div>
      
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';

const copyMessage = ref('');

const copyEmail = async (email) => {
    try {
        await navigator.clipboard.writeText(email);
        copyMessage.value = 'Скопировано! ✅';
        setTimeout(() => copyMessage.value = '', 2000);
    } catch (err) {
        // Fallback
        const textArea = document.createElement("textarea");
        textArea.value = email;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        copyMessage.value = 'Скопировано! ✅';
        setTimeout(() => copyMessage.value = '', 2000);
    }
};
</script>