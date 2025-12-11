<template>
  <div class="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4 sm:px-6 lg:px-8">
    
    <div class="mb-8">
       <router-link to="/">
          <img src="/favicon.svg" alt="Logo" class="h-12 w-auto mx-auto">
       </router-link>
       <h2 class="mt-4 text-center text-3xl font-extrabold text-gray-900">
         Восстановление доступа
       </h2>
       <p class="mt-2 text-center text-sm text-gray-600">
         Не волнуйтесь, мы поможем вернуть ваш аккаунт
       </p>
    </div>

    <div class="bg-white py-8 px-10 shadow-2xl rounded-3xl w-full max-w-md border border-gray-100">
      
      <div v-if="!resetSuccess">
          <form class="space-y-6" @submit.prevent="handleReset">
            
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email адрес</label>
              <div class="relative rounded-md shadow-sm">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg class="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <input type="email" id="email" v-model="email" required 
                       class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 transition sm:text-sm placeholder-gray-400" 
                       placeholder="vash_email@example.com">
              </div>
            </div>

            <div v-if="authStore.state.error" class="bg-red-50 text-red-600 text-sm p-3 rounded-xl border border-red-100 flex items-center">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                {{ authStore.state.error }}
            </div>

            <button type="submit" :disabled="authStore.state.loading" 
                    class="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed">
              <svg v-if="authStore.state.loading" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              {{ authStore.state.loading ? 'Отправляем...' : 'Отправить ссылку' }}
            </button>
          </form>
      </div>

      <div v-else class="text-center py-6">
          <div class="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
            <svg class="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-2">Письмо отправлено!</h3>
          <p class="text-gray-600 mb-6">
            Мы отправили ссылку для сброса пароля на <b>{{ email }}</b>. Проверьте папку "Спам", если письма нет.
          </p>
          <button @click="email = ''; resetSuccess = false" class="text-indigo-600 font-bold hover:underline">Отправить повторно</button>
      </div>

      <div class="mt-8 border-t border-gray-100 pt-6 text-center">
        <router-link to="/login" class="font-medium text-indigo-600 hover:text-indigo-500 flex items-center justify-center gap-2">
           <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
           Вернуться ко входу
        </router-link>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { authStore } from '../stores/auth';

const email = ref('');
const resetSuccess = ref(false);

const handleReset = async () => {
    resetSuccess.value = false;
    authStore.state.error = null;
    
    const success = await authStore.requestPasswordReset(email.value);
    
    if (success) {
        resetSuccess.value = true;
    }
};
</script>