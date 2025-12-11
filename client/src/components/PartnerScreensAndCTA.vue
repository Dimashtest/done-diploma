<template>
  <section class="max-w-screen-xl mx-auto px-4 lg:px-8 mb-32">
    
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
      
      <div class="bg-gradient-to-br from-[#3b82f6] to-[#2563eb] 
                  p-10 md:p-14 rounded-[40px] text-white relative overflow-hidden 
                  flex flex-col h-[550px]"> <h2 class="text-3xl md:text-4xl font-extrabold mb-6 leading-tight max-w-md relative z-20">
          Планируете расписание и видите количество записей на ваши занятия
        </h2>
        
        <div class="absolute right-0 bottom-0 w-[95%] h-[65%] z-10 transform translate-x-[-1%] translate-y-[5%]">
             <img src="/schedule.png" alt="Экран расписания" 
                  class="w-full h-full object-contain object-bottom shadow-2xl rounded-tl-2xl">
        </div>
      </div>

      <div class="bg-gradient-to-br from-[#3b82f6] to-[#2563eb] 
                  p-10 md:p-14 rounded-[40px] text-white relative overflow-hidden 
                  flex flex-col h-[550px]">
        
        <h2 class="text-3xl md:text-4xl font-extrabold mb-6 leading-tight max-w-md relative z-20">
          Знаете ваш заработок за любой период
        </h2>
        
        <div class="absolute right-0 bottom-0 w-[85%] h-[75%] z-10 transform translate-x-[7%] translate-y-[5%]">
             <img src="/finance.jpeg" alt="Экран финансов" 
                  class="w-full h-full object-contain object-bottom shadow-2xl rounded-tl-2xl">
        </div>
      </div>
      
    </div>

    <div class="bg-[#B9FF66] rounded-[40px] p-12 md:p-16 text-center shadow-lg relative overflow-hidden">
      
      <div class="relative z-10">
          <h3 class="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Оставьте заявку на партнерство
          </h3>
          <p class="text-gray-700 text-lg md:text-xl mb-10 font-medium">
            Мы вам позвоним или напишем в мессенджер
          </p>

          <div class="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
            <div class="relative w-full sm:w-auto flex-grow">
                 <input type="tel" 
                   placeholder="+7 (___) ___-__-__" 
                   v-model="phoneNumber"
                   @input="formatPhone"
                   class="w-full p-5 rounded-2xl text-gray-900 border-none focus:ring-4 focus:ring-green-400 outline-none text-lg font-medium shadow-sm text-center sm:text-left"
                   maxlength="18">
            </div>
            
            <button @click="submitApplication"
                    :disabled="loading"
                    class="bg-[#3b82f6] text-white font-bold py-5 px-10 rounded-2xl text-lg shadow-lg hover:bg-blue-700 transition-transform active:scale-95 w-full sm:w-auto disabled:opacity-70">
              {{ loading ? 'Отправка...' : 'Оставить заявку' }}
            </button>
          </div>
      </div>

    </div>
    
    <StatusNotification :isOpen="notify.show" :message="notify.message" :type="notify.type" @close="notify.show = false" />

  </section>
</template>

<script setup>
import { ref, reactive } from 'vue';
import StatusNotification from './StatusNotification.vue';

const phoneNumber = ref('');
const loading = ref(false);
const notify = reactive({ show: false, message: '', type: 'success' });

const showNotify = (type, msg) => {
    notify.type = type;
    notify.message = msg;
    notify.show = true;
    setTimeout(() => notify.show = false, 4000);
};

// маска ввода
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
  if (phoneNumber.value.length < 18) {
      showNotify('error', 'Введите полный номер телефона');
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