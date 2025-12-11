<template>
  <div class="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
    
    <div class="mb-8">
       <router-link to="/">
          <img src="/favicon.svg" alt="Logo" class="h-12 w-auto mx-auto">
       </router-link>
    </div>

    <div class="bg-white py-8 px-10 shadow-2xl rounded-3xl w-full max-w-md border border-gray-100">
      <h2 class="text-2xl font-extrabold text-gray-900 text-center mb-6">Задайте новый пароль</h2>

      <div v-if="success">
          <div class="text-center">
              <div class="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
                <svg class="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h3 class="text-lg font-bold text-gray-900">Пароль успешно изменен!</h3>
              <p class="text-gray-500 mt-2 mb-6">Теперь вы можете войти с новым паролем.</p>
              <router-link to="/login" class="block w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition text-center">
                  Перейти ко входу
              </router-link>
          </div>
      </div>

      <form v-else @submit.prevent="handleReset" class="space-y-6">
        <div>
           <label class="block text-sm font-medium text-gray-700 mb-1">Придумайте новый пароль (мин. 8 символов)</label>
           <input type="password" v-model="password" required minlength="8" placeholder="Новый пароль"
                  class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500">
        </div>
        
        <div v-if="authStore.state.error" class="bg-red-50 text-red-600 text-sm p-3 rounded-xl">
            {{ authStore.state.error }}
        </div>

        <button type="submit" :disabled="authStore.state.loading" 
                class="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition disabled:opacity-50">
            {{ authStore.state.loading ? 'Сохранение...' : 'Сохранить новый пароль' }}
        </button>
      </form>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { authStore } from '../stores/auth';

const route = useRoute();
const password = ref('');
const success = ref(false);

const handleReset = async () => {
    const token = route.query.token;
    
    if (!token) {
        authStore.state.error = 'Ошибка: Токен сброса отсутствует. Запросите ссылку снова.';
        return;
    }

    const ok = await authStore.resetPasswordConfirm(token, password.value);
    if (ok) {
        success.value = true;
    }
};
</script>