<template>
  <section class="bg-gray-50 py-16 md:py-24 rounded-[40px] ml-3 mr-3">
    <div class="max-w-screen-xl mx-auto px-4 lg:px-8">
      
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
          Собрали все виды спорта
        </h2>
        <p class="text-gray-600">
          И каждый месяц добавляем что-то новенькое
        </p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        
        <Card title="Тренажерный зал" image="/gym1.jpg" @select-category="goToGymsWithFilter" />
        
        <Card title="Водные виды спорта" image="/pool.jpg" @select-category="goToGymsWithFilter" />
        
        <Card title="Стретчинг и пилатес" image="/stretching.jpg" @select-category="goToGymsWithFilter" />
        
        <Card title="Йога" image="/yoga2.jpg" @select-category="goToGymsWithFilter" />
        
        <Card title="Интенсивные занятия" image="/intense.jpg" @select-category="goToGymsWithFilter" />
        
        <Card title="Единоборства" image="/martial.jpg" @select-category="goToGymsWithFilter" />
        
      </div>
    </div>
  </section>
</template>

<script setup>
import Card from './CategoryCard.vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const categoryMap = {
    "Тренажерный зал": "Тренажерный зал",
    "Водные виды спорта": "Плавание", 
    "Стретчинг и пилатес": "Пилатес",
    "Йога": "Йога",
    "Интенсивные занятия": "Кроссфит", 
    "Единоборства": "Единоборства",
};

const goToGymsWithFilter = (title) => {
    const discipline = categoryMap[title];

    if (discipline) {
        router.push({ 
            path: '/gyms', 
            query: { discipline: discipline }
        });
    } else {
        router.push('/gyms');
    }
}
</script>