<template>
  <header class="w-full fixed top-0 left-0 right-0 z-50 bg-white shadow-md py-3 border-b border-gray-200">
    <div class="container mx-auto px-4 flex justify-between items-center relative">
      
      <router-link to="/">
        <img src="/favicon.svg" alt="1FIT Logo" class="h-8">
      </router-link>

      <nav class="hidden lg:flex space-x-6 text-base font-medium">
        <router-link v-for="item in menuItems" :key="item.name" :to="item.link"
          class="text-gray-700 hover:text-blue-600 font-semibold transition-colors duration-200">
          {{ item.name }}
        </router-link>
      </nav>

      <div class="flex items-center space-x-3 z-20">
        
        <button @click="cartStore.toggleCart()" class="relative p-2 text-gray-600 hover:text-indigo-600 transition rounded-full hover:bg-gray-100 mr-2">
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
            <span v-if="cartStore.itemCount.value > 0" class="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white shadow-sm">
                {{ cartStore.itemCount.value }}
            </span>
        </button>

        <div class="h-6 w-px bg-gray-300 mx-2 hidden md:block"></div>

        <template v-if="!authStore.state.token">
          <router-link to="/login" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-xl transition hidden md:block">
            Войти
          </router-link>
        </template>
        
        <template v-else>
          <router-link to="/profile" class="flex items-center gap-3 hover:bg-gray-100 p-1 pr-4 rounded-full transition group mr-2" title="Личный кабинет">
              
              <div class="w-10 h-10 rounded-full overflow-hidden border border-gray-200 shadow-sm bg-gray-100 flex-shrink-0 relative">
                  <img v-if="userAvatarUrl" 
                       :src="userAvatarUrl" 
                       alt="Avatar" 
                       class="w-full h-full object-cover">
                  
                  <div v-else class="w-full h-full flex items-center justify-center text-indigo-600 font-bold text-sm bg-indigo-50">
                      {{ userInitials }}
                  </div>
              </div>

              <span class="font-medium text-gray-700 group-hover:text-indigo-600 hidden md:block max-w-[120px] truncate">
                  {{ displayName }}
              </span>
          </router-link>
          
          <button @click="handleLogout" class="text-gray-400 hover:text-red-600 p-2 transition rounded-full hover:bg-red-50 hidden md:block" title="Выйти из аккаунта">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
          </button>
        </template>

        <button @click="isMobileMenuOpen = !isMobileMenuOpen" class="lg:hidden text-gray-600 ml-2 hover:text-indigo-600">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </button>
      </div>

      <transition enter-active-class="transition ease-out duration-200" enter-from-class="opacity-0 -translate-y-2" enter-to-class="opacity-100 translate-y-0" leave-active-class="transition ease-in duration-150" leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-2">
        <div v-if="isMobileMenuOpen" class="absolute top-full left-0 w-full bg-white shadow-xl lg:hidden z-10 py-4 rounded-b-3xl border-t border-gray-100">
          <nav class="flex flex-col items-center space-y-2 text-sm font-medium">
             <router-link v-for="item in menuItems" :key="item.name" :to="item.link" @click="isMobileMenuOpen = false" class="text-gray-700 hover:text-blue-600 w-full text-center py-3 hover:bg-gray-50">{{ item.name }}</router-link>
             
             <div class="border-t w-full pt-4 px-6 mt-2 pb-2">
                 <template v-if="authStore.state.token">
                     <div class="flex items-center justify-center gap-3 mb-4">
                        <div class="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">
                            {{ userInitials }}
                        </div>
                        <span class="font-bold text-gray-800">{{ displayName }}</span>
                     </div>
                     <router-link to="/profile" @click="isMobileMenuOpen = false" class="block w-full text-center bg-gray-100 text-gray-800 font-bold py-3 rounded-xl mb-3 hover:bg-gray-200">Личный кабинет</router-link>
                     <button @click="handleLogoutMobile" class="w-full text-center text-red-600 font-bold py-3 border border-red-100 rounded-xl hover:bg-red-50">Выйти</button>
                 </template>
                 <template v-else>
                     <router-link to="/login" @click="isMobileMenuOpen = false" class="block w-full text-center bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-200">Войти</router-link>
                 </template>
             </div>
          </nav>
        </div>
      </transition>

    </div>
    
    <CartDrawer />
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'; 
import { useRouter } from 'vue-router'; 
import { authStore } from '../stores/auth'; 
import { cartStore } from '../stores/cart';
import CartDrawer from './CartDrawer.vue';

const router = useRouter();
const menuItems = [
  { name: 'Все залы', link: '/gyms' },
  { name: 'Цены', link: '/prices' },
  { name: 'Компания', link: '/company' },
  { name: 'Партнерам', link: '/partners' },
  { name: 'FAQ', link: '/faq' },
  { name: 'Сообщество', link: '/posts'}
];
const isMobileMenuOpen = ref(false);

// имя пользователя
const displayName = computed(() => {
    const user = authStore.state.user;
    if (user && user.username) return user.username;
    if (user && user.full_name) return user.full_name;
    return 'User';
});

// URL Аватарки
const userAvatarUrl = computed(() => {
    const user = authStore.state.user;
    if (user && user.avatar_url) {
        return `http://localhost:3000${user.avatar_url}`;
    }
    return null;
});

// инициалы для заглушки
const userInitials = computed(() => {
    const name = displayName.value;
    return name.substring(0, 2).toUpperCase();
});

const handleLogout = () => {
    authStore.logout();
    router.push('/'); 
};

const handleLogoutMobile = () => {
    handleLogout();
    isMobileMenuOpen.value = false;
};
</script>