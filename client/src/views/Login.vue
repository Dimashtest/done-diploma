<template>
  <div class="bg-gray-100 min-h-screen pt-[50px] flex items-center justify-center p-4">
    <div class="w-full max-w-md bg-white p-8 md:p-10 rounded-3xl shadow-2xl">
      <div class="text-center mb-8">
        <h1 class="text-2xl font-extrabold text-gray-900">С возвращением!</h1>
        <p v-if="authStore.state.error" class="mt-2 text-red-500 font-medium">
            {{ authStore.state.error }}
        </p>
        <p v-else class="mt-2 text-gray-500 text-sm">
            Введите ваш email и пароль.
        </p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-6">
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" id="email" v-model="email" required :disabled="authStore.state.loading"
            class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
            placeholder="name@example.com">
        </div>

        <div>
          <div class="flex justify-between items-center mb-1">
            <label for="password" class="block text-sm font-medium text-gray-700">Пароль</label>
            <router-link to="/forgot-password" class="text-xs text-indigo-600 hover:text-indigo-800 transition">
              Забыли пароль?
            </router-link>
          </div>
          <input type="password" id="password" v-model="password" required :disabled="authStore.state.loading"
            class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
            placeholder="••••••••">
        </div>

        <div>
          <button type="submit" :disabled="authStore.state.loading"
            class="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-lg font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 disabled:bg-indigo-400">
            <span v-if="authStore.state.loading">Вход...</span>
            <span v-else>Войти</span>
          </button>
        </div>
      </form>
      
      <div class="mt-6 text-center">
        <p class="text-sm text-gray-600">
          Нет аккаунта?
          <router-link to="/register" class="font-medium text-indigo-600 hover:text-indigo-800 transition">
            Зарегистрироваться
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { authStore } from '../stores/auth';

const router = useRouter();

const email = ref('');
const password = ref('');

const handleLogin = async () => {
    // сбрасываем старые ошибки перед новой попыткой
    authStore.state.error = null;
    
    const success = await authStore.login(email.value, password.value);
    
    if (success) {
        router.push('/');
    } else {
        password.value = ''; // очищаем пароль при неудачной попытке
    }
};
</script>