<template>
  <section class="max-w-screen-xl mx-auto px-4 lg:px-8 mb-32">
    
    <div class="mb-32">
        <h2 class="text-3xl md:text-4xl font-extrabold text-gray-900 text-center mb-16">
        Как выглядит работа с 1Fit
        </h2>
        
        <div class="grid grid-cols-2 md:grid-cols-5 gap-x-2 gap-y-2 text-center relative">
            <div v-for="(step, index) in workflowSteps" :key="index" class="flex flex-col items-center relative z-10">
                
                <div class="w-20 h-16 mb-6 rounded-2xl flex items-center justify-center shadow-sm"
                    :style="{ backgroundColor: '#e0e7ff' }"> <img :src="step.icon" :alt="step.title" class="w-10 h-10 object-contain"> 
                </div>
                
                <p class="text-sm font-medium text-gray-600 max-w-[160px] leading-snug">
                    {{ step.title }}
                </p>
            </div>
        </div>
    </div>

    <div>
        <h2 class="text-3xl md:text-4xl font-extrabold text-gray-900 text-center mb-16">
            Почему сотрудничество с 1Fit — выгодно?
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
            <div v-for="(benefit, index) in benefits" :key="index" 
                class="bg-[#f8fafc] p-8 rounded-[32px] flex flex-col items-start justify-start h-full transition hover:shadow-lg border border-transparent hover:border-indigo-100">
                
                <div class="w-16 h-16 mb-6 rounded-2xl flex items-center justify-center text-white text-2xl shadow-md"
                    :style="{ backgroundColor: benefit.iconBgColor }">
                    <img v-if="benefit.icon" :src="benefit.icon" :alt="benefit.title" class="w-8 h-8 object-contain invert brightness-0">
                </div>
                
                <h3 class="text-xl font-bold text-gray-900 mb-3 leading-tight">
                    {{ benefit.title }}
                </h3>
                
                <p class="text-gray-500 text-sm leading-relaxed">
                    {{ benefit.description }}
                </p>
            </div>
        
        </div>
    </div>

  </section>
</template>

<script setup>
import { ref } from 'vue';

const workflowSteps = ref([
  {
    title: 'Оставляете заявку на партнерство',
    icon: '/blank.svg', 
  },
  {
    title: 'Получаете доступ в личный кабинет',
    icon: '/profile.svg',
  },
  {
    title: 'Размещаете расписание своих занятий',
    icon: '/run.svg',
  },
  {
    title: 'Встречаете на занятиях новых пользователей',
    icon: '/smile.svg',
  },
  {
    title: 'Получаете оплату за каждое посещение',
    icon: '/money.svg',
  },
]);

const benefits = ref([
  {
    title: 'Свежий приток людей',
    description: 'Добавим ваш зал в приложение, благодаря чему о вас узнают новые люди и запишутся на занятия',
    icon: '/contact2.svg', 
    iconBgColor: '#a855f7'
  },
  {
    title: 'Увеличенный заработок',
    description: 'К обычным посетителям вашего зала добавятся пользователи 1Fit, которые повысят вашу прибыль',
    icon: '/money2.svg',
    iconBgColor: '#22c55e'
  },
  {
    title: 'Постоянные пользователи',
    description: 'Соберем и проанализируем отзывы тех людей, которые возвращаются к вам на занятия чаще всего',
    icon: '/profile2.svg',
    iconBgColor: '#3b82f6'
  },
  {
    title: 'Высокая заполняемость',
    description: 'Поможем заполнить посетителями непопулярное время занятий — утреннее и дневное',
    icon: '/stats.png',
    iconBgColor: '#34d399'
  },
  {
    title: 'Бесплатный сервис',
    description: 'Вы не платите за работу с нами. Только получаете деньги за каждое посещение вашего занятия',
    icon: '/free.svg',
    iconBgColor: '#8b5cf6'
  },
  {
    title: 'Комфортная система',
    description: 'Вы сами управляете своим расписанием и выбираете удобные часы для своих тренировок',
    icon: '/star2.svg',
    iconBgColor: '#eab308'
  },
]);
</script>

<style scoped>

</style>