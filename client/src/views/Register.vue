<template>
  <div class="bg-gray-100 min-h-screen pt-[50px] flex items-center justify-center p-4">
    <div class="w-full max-w-md bg-white p-8 md:p-10 rounded-3xl shadow-2xl">
      <div class="text-center mb-8">
        <h1 class="text-2xl font-extrabold text-gray-900">Создайте аккаунт</h1>
        <p v-if="authStore.state.error" class="mt-2 text-red-500 font-medium text-sm animate-pulse">
            {{ authStore.state.error }}
        </p>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-6">
        
        <div>
          <label for="username" class="block text-sm font-medium text-gray-700 mb-1">Имя пользователя</label>
          <input type="text" id="username" v-model="username" required :disabled="authStore.state.loading"
            class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
            placeholder="Ваше имя пользователя">
        </div>

        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" id="email" v-model="email" required :disabled="authStore.state.loading"
            class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
            placeholder="name@example.com">
        </div>

        <div>
          <div class="flex justify-between items-center mb-1">
             <label for="password" class="block text-sm font-medium text-gray-700">Пароль</label>
             <span v-if="password.length > 0 && password.length < 8" 
                   class="text-xs text-red-500 font-bold transition-opacity duration-300">
                   Минимум 8 символов!
             </span>
          </div>
          
          <input type="password" id="password" v-model="password" required :disabled="authStore.state.loading"
            :class="[
                'w-full px-4 py-3 border rounded-xl focus:ring-indigo-500 focus:border-indigo-500 transition duration-150',
                (password.length > 0 && password.length < 8) ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'
            ]"
            placeholder="••••••••">
        </div>

        <div>
          <div class="flex justify-between items-center mb-1">
             <label for="confirmPassword" class="block text-sm font-medium text-gray-700">Повторите пароль</label>
             <span v-if="confirmPassword.length > 0 && password !== confirmPassword" 
                   class="text-xs text-red-500 font-bold transition-opacity duration-300">
                   Пароли не совпадают!
             </span>
              <span v-else-if="confirmPassword.length > 0 && password === confirmPassword" 
                   class="text-xs text-green-600 font-bold transition-opacity duration-300">
                   Совпадают ✓
             </span>
          </div>

          <input type="password" id="confirmPassword" v-model="confirmPassword" required :disabled="authStore.state.loading"
            :class="[
                'w-full px-4 py-3 border rounded-xl focus:ring-indigo-500 focus:border-indigo-500 transition duration-150',
                (confirmPassword.length > 0 && password !== confirmPassword) ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'
            ]"
            placeholder="••••••••">
        </div>
        
        <div class="flex items-start">
          <input id="terms" type="checkbox" v-model="termsAccepted" required :disabled="authStore.state.loading"
            class="h-4 w-4 text-indigo-600 border-gray-300 rounded mt-1">
          <label for="terms" class="ml-3 text-sm text-gray-600">
            Я согласен с правилами
          </label>
        </div>

        <div>
            <button type="submit" 
            :disabled="authStore.state.loading || password.length < 8 || password !== confirmPassword"
            :class="[
                'w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-lg font-bold text-white transition duration-150',
                (password.length < 8 || password !== confirmPassword) ? 'bg-indigo-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
            ]">
            <span v-if="authStore.state.loading">Регистрация...</span>
            <span v-else>Создать аккаунт</span>
          </button>
        </div>
      </form>
      
      <div class="mt-6 text-center">
        <p class="text-sm text-gray-600">
          Уже зарегистрированы?
          <router-link to="/login" class="font-medium text-indigo-600 hover:text-indigo-800 transition">
            Войти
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

const username = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const termsAccepted = ref(false);

const handleRegister = async () => {
    // двойная защита: если пользователь как-то нажал кнопку с ошибками, не отправляем запрос
    if (password.value.length < 8 || password.value !== confirmPassword.value) {
        return; 
    }

    authStore.state.error = null;

    if (!termsAccepted.value) {
        authStore.state.error = 'Необходимо принять правила и условия.';
        return;
    }

    const success = await authStore.register(username.value, email.value, password.value);
    
    if (success) {
        router.push('/login'); 
    }
};
</script>