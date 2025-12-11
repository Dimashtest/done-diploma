<template>
  <section class=" px-4 mt-10 md:mt-20 mb-20">

    <div class="w-full bg-gradient-to-r from-[#3b82f6] to-[#2563eb] 
                rounded-[40px] overflow-hidden shadow-2xl text-white 
                relative min-h-[550px] flex items-center">

      <div class="w-full h-full flex items-center justify-between relative z-20 px-8 md:px-16 lg:px-20">

        <div class="w-full md:w-1/2 lg:w-[45%] flex flex-col justify-center py-12">

          <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-[1.1]">
            Станьте нашим партнером
          </h1>

          <p class="text-lg md:text-xl text-blue-100 mb-8 max-w-md leading-relaxed">
            Добавьте свой зал или студию в приложение и получите поток новых пользователей
          </p>

          <div class="flex items-center space-x-3 mb-8">
            <svg class="w-7 h-7 text-[#4ade80]" fill="none" stroke="currentColor" viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
            </svg>
            <span class="text-2xl font-bold tracking-wide">+7 707 836 61 91</span>
          </div>

          <div class="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl w-full max-w-sm shadow-lg">
            <p class="font-bold mb-4 text-white text-lg">Оставьте заявку на партнерство</p>

            <input type="tel" placeholder="+7 (___) ___-__-__"
              class="w-full p-4 mb-4 rounded-xl text-gray-900 bg-white border-none focus:ring-4 focus:ring-blue-300 outline-none transition placeholder-gray-400 text-lg font-medium"
              v-model="phoneNumber" @input="formatPhone" maxlength="18">

            <button @click="submitApplication" :disabled="loading"
              class="bg-black text-white font-bold py-4 px-6 rounded-xl w-full text-lg
                          shadow-xl hover:bg-gray-900 transition-transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed">
              {{ loading ? 'Отправка...' : 'Оставить заявку' }}
            </button>
          </div>

        </div>

        <div class="hidden md:block md:w-1/2 lg:w-[55%]"></div>

      </div>

      <div class="hidden md:block absolute right-[-5%] -bottom-[290px] transform -translate-y-1/2 h-[90%] z-10">
        <img src="/Calendar.png" alt="Интерфейс расписания"
          class="w-full h-full object-contain object-right drop-shadow-2xl">
      </div>

    </div>

    <StatusNotification :isOpen="notify.show" :message="notify.message" :type="notify.type"
      @close="notify.show = false" />

  </section>
</template>

<script setup>
import { ref, reactive } from 'vue';
import StatusNotification from './StatusNotification.vue'; 

const phoneNumber = ref('');
const loading = ref(false);

// состояние уведомления
const notify = reactive({ show: false, message: '', type: 'success' });

const showNotify = (type, msg) => {
  notify.type = type;
  notify.message = msg;
  notify.show = true;
  setTimeout(() => notify.show = false, 4000); // скрыть через 4 сек
};
const formatPhone = (event) => {
  let input = event.target.value.replace(/\D/g, '');
  if (!input) { phoneNumber.value = ''; return; }
  if (['7', '8'].includes(input[0])) input = input.substring(1);
  input = input.substring(0, 10);

  let formatted = '+7';
  if (input.length > 0) formatted += ' (' + input.substring(0, 3);
  if (input.length >= 4) formatted += ') ' + input.substring(3, 6);
  if (input.length >= 7) formatted += '-' + input.substring(6, 8);
  if (input.length >= 9) formatted += '-' + input.substring(8, 10);

  phoneNumber.value = formatted;
};

const submitApplication = async () => {
  // только если введено ровно 11 цифр (7 + номер)
  const digits = phoneNumber.value.replace(/\D/g, '');

  if (digits.length !== 11) {
    showNotify('error', 'Номер введен не полностью');
    return;
  }

  loading.value = true;
  try {
    const response = await fetch('http://localhost:3000/api/partners', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: phoneNumber.value })
    });
    if (response.ok) {
      showNotify('success', 'Заявка принята!');
      phoneNumber.value = '';
    } else {
      showNotify('error', 'Ошибка отправки');
    }
  } catch (e) { showNotify('error', 'Ошибка сети'); }
  finally { loading.value = false; }
};
</script>