<template>
  <section class="bg-[#4044F4] mx-4 text-white py-16 md:py-24 rounded-[40px] mt-[20px] shadow-2xl relative z-10"> 
      
      <div class="max-w-screen-xl mx-auto px-4 lg:px-8 text-center">
        
        <div class="mb-12 md:mb-16">
          <h2 class="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
            Выберите свой абонемент
          </h2>
          <p class="text-indigo-100 text-lg max-w-2xl mx-auto">
            Единый абонемент во все залы города. Без ограничений по времени и количеству посещений.
          </p>
        </div>

        <div v-if="loading" class="flex justify-center py-20">
            <div class="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent"></div>
        </div>
        
        <div v-else-if="error" class="text-red-200 bg-red-900/50 p-4 rounded-xl inline-block">
            {{ error }}
        </div>

        <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start">
          <PricingCard 
            v-for="sub in subscriptions" 
            :key="sub.id" 
            :product="sub" 
          />
        </div>
        
      </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import PricingCard from './PricingCard.vue'; 

const subscriptions = ref([]);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
    try {
        const response = await fetch('http://localhost:3000/api/subscriptions');
        
        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        subscriptions.value = data;
    } catch (e) {
        console.error('Ошибка загрузки:', e);
        error.value = 'Не удалось загрузить тарифы. Проверьте, запущен ли backend.';
    } finally {
        loading.value = false;
    }
});
</script>