<template>
  <div @click="$emit('selectCategory', props.title)"
    :aria-label="`Перейти к ${props.title}`" 
    :class="['relative overflow-hidden rounded-xl shadow-md cursor-pointer transform transition-transform duration-300 hover:scale-[1.03] group', props.class]">
    
    <img :src="props.image" :alt="props.title" class="absolute inset-0 w-full h-full object-cover z-0">
    
    <div :class="['absolute inset-0 bg-gradient-to-t rounded-xl', props.class, 'opacity-90 z-10']"></div>
    
    <div class="relative p-4 md:p-6 flex flex-col justify-start items-start h-full text-white z-20">
      <div class="absolute top-4 left-4">
        <h3 class="text-xl md:text-2xl font-bold mb-1 leading-snug">{{ props.title }}</h3>
        <p class="text-sm md:text-base text-gray-200">{{ props.subtitle }}</p>
      </div>
      
      <div class="h-[200px] md:h-[250px] w-full"></div> 

      <button class="absolute bottom-4 left-4 bg-white text-indigo-600 rounded-full w-10 h-10 
                     flex items-center justify-center 
                     opacity-0 group-hover:opacity-100 
                     scale-75 group-hover:scale-100 
                     transition-all duration-300 ease-in-out z-30">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </button>

    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'; 

// эмитируем событие при клике, передавая заголовок категории
defineEmits(['selectCategory']);

const props = defineProps({
  title: String,
  subtitle: String,
  image: String,
  class: String,
});
</script>