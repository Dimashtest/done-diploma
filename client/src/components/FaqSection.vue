<template>
  <section class=" px-4 mt-[80px] mb-6">
    
    <div class="bg-gradient-to-r from-blue-700 to-indigo-600 
                p-6 md:p-12 lg:p-16 rounded-[40px] shadow-2xl text-white">
      
      <h2 class="text-3xl md:text-4xl lg:text-5xl font-extrabold text-center mb-10 md:mb-16">
        Часто задаваемые вопросы
      </h2>
      
      <div class="space-y-4 flex flex-col items-center justify-center">
        
        <div v-for="(item, index) in faqItems" :key="index" 
             class="bg-white rounded-2xl w-[800px] shadow-md overflow-hidden transition-all duration-300">
          
          <button @click="toggleFaq(index)"
                  class="w-full text-left p-4 md:p-6 flex justify-between items-center text-gray-900 focus:outline-none">
            
            <span class="text-lg md:text-xl font-semibold">
              {{ item.question }}
            </span>
            
            <svg :class="['w-6 h-6 transform transition-transform duration-300', 
                          { 'rotate-180 text-indigo-600': activeIndex === index, 'text-gray-500': activeIndex !== index }]" 
                 fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          
          <div v-show="activeIndex === index" class="px-4 pb-4 md:px-6 md:pb-6 text-gray-700 border-t border-gray-200">
            <div class="pt-4 space-y-3">
              <p v-for="(paragraph, pIndex) in item.answer" :key="pIndex" class="text-base leading-relaxed">
                {{ paragraph }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    
  </section>
</template>

<script setup>
import { ref } from 'vue';

const activeIndex = ref(); // открываем первый элемент по умолчанию

// массив с данными FAQ
const faqItems = ref([
  {
    question: "Что такое 1Fit?",
    answer: [
      "1Fit — это абонемент на все виды спорта.",
      "По уан фиту можно сходить не только в спортзал или в бассейн, а ещё посетить йогу, танцы, бокс и фехтование. Взять в аренду сноуборд или велик. И даже сходить в баню или на массаж.",
      "Прямо сейчас в Казахстане 1422 зала во всех городах:",
      "Вот города, в которых сейчас можно заниматься по уан фиту: Алматы, Астана, Шымкент, Актау, Актобе, Атырау, Кокшетау, Караганда, Костанай, Кызылорда, Уральск, Усть-Каменогорск, Павлодар, Петропавловск, Семей, Тараз.",
      "Если у вас универсальный абонемент, вы сможете посещать занятия в любом из доступных городов в Казахстане. Если городской — то только в своём городе."
    ]
  },
  {
    question: "Как купить абонемент?",
    answer: ["Позвоните нам или напишите на почту antonb2b@1fit.app, и мы вам поможем."]
  },
  {
    question: "Как записаться на занятие?",
    answer: ["Запись на занятия осуществляется через мобильное приложение 1Fit."]
  },
  {
    question: "Могу ли я отменить занятие?",
    answer: ["Да, отмена занятия возможна в приложении за определенное время до начала (обычно 2 часа, но зависит от зала)."]
  },
  {
    question: "Что будет, если я пропущу занятие?",
    answer: ["За пропуск занятия без отмены зал может наложить штраф в виде 'заморозки' вашего абонемента на определенный срок."]
  },
  {
    question: "Что такое гостевой абонемент?",
    answer: ["Это дополнительный абонемент, который вы можете подарить другу или коллеге, чтобы он тоже мог попробовать 1Fit."]
  },
  {
    question: "Как поделиться промокодом с друзьями?",
    answer: ["Промокодом можно поделиться через мобильное приложение в разделе 'Пригласить друзей'."]
  }
]);

// функция для переключения состояния аккордеона
const toggleFaq = (index) => {
  // если нажат уже открытый элемент, закрываем его (ставим null) иначе открываем новый элемент
  activeIndex.value = activeIndex.value === index ? null : index;
};
</script>