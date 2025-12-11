<template>
  <transition name="drawer">
    <div v-if="isOpen && gym" 
         class="fixed inset-0 z-[60] flex justify-start bg-black bg-opacity-50 backdrop-blur-sm"
         @click.self="$emit('close')">
      
      <div class="bg-white w-[400px] h-full overflow-y-auto relative shadow-2xl flex flex-col"
           @click.stop>
        
        <button @click="$emit('close')" 
                class="absolute top-4 right-4 z-50 text-gray-700 bg-white/80 backdrop-blur rounded-full p-2 hover:bg-white shadow-sm transition">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>

        <div class="flex-grow">
            <div class="relative bg-gray-200 h-56 overflow-hidden group">
                <img :src="getImgUrl(gym.image)" 
                     :alt="gym.name" 
                     class="w-full h-full object-cover transition transform group-hover:scale-105 duration-700">
                
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div class="absolute bottom-4 left-6 text-white">
                    <h2 class="text-2xl font-extrabold leading-tight shadow-black drop-shadow-md">{{ gym.name }}</h2>
                    <p class="text-sm opacity-90 font-medium">{{ gym.type }}</p>
                </div>
            </div>
          
            <div class="px-6 py-6">
                <div class="flex items-center text-sm text-gray-600 mb-6 bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <span class="text-yellow-500 mr-1 text-lg">★</span>
                    <span class="font-bold text-gray-900 mr-2 text-lg">{{ gym.rating }}</span>
                    <span class="text-xs text-gray-400">| Отличный выбор</span>
                </div>

                <h3 class="font-bold text-gray-900 mb-2">О месте</h3>
                <p class="text-gray-600 text-sm mb-6 leading-relaxed">{{ gym.details?.description }}</p>

                <div class="mb-6">
                    <h4 class="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wide">Направления</h4>
                    <div class="flex flex-wrap gap-2">
                        <span v-for="discipline in gym.details?.disciplines" :key="discipline"
                            class="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wide rounded-lg">
                            {{ discipline }}
                        </span>
                    </div>
                </div>

                <div class="mb-6">
                    <h4 class="font-bold mb-3 text-sm uppercase tracking-wide text-gray-400">
                        Выберите время для записи
                    </h4>
                    
                    <div class="space-y-2">
                        <div v-if="!gym.details?.schedule?.length" class="text-gray-400 text-sm italic">
                            Расписание уточняйте у администратора.
                        </div>
                        
                        <div v-for="(item, i) in gym.details?.schedule" :key="i"
                             @click="selectSlot(item)"
                             class="flex justify-between items-center p-3 border rounded-xl shadow-sm transition cursor-pointer select-none"
                             :class="isSlotSelected(item) 
                                ? 'bg-indigo-600 border-indigo-600 text-white' 
                                : 'bg-white border-gray-100 hover:border-indigo-300 text-gray-700'">
                            
                            <span class="font-bold">{{ item.day }}</span>
                            <span class="font-bold text-sm"
                                  :class="isSlotSelected(item) ? 'text-indigo-100' : 'text-indigo-600 bg-indigo-50 px-2 py-1 rounded'">
                                {{ item.time }}
                            </span>
                            
                            <div v-if="isSlotSelected(item)">
                                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="p-6 border-t bg-white shadow-[0_-5px_15px_rgba(0,0,0,0.05)] sticky bottom-0 z-10">
             
             <div v-if="!hasSubscription && authStore.state.token" class="mb-3 bg-yellow-100 border border-yellow-400 text-yellow-700 p-3 rounded-xl text-sm animate-pulse">
                <strong class="font-bold">Нет активной подписки!</strong> 
                Для записи на занятие необходимо <router-link to="/prices" class="underline font-bold" @click="$emit('close')">купить абонемент</router-link>.
             </div>

             <div v-if="!selectedSlot && authStore.state.token && hasSubscription" class="text-center text-sm text-gray-500 mb-2">
                 Нажмите на время выше, чтобы выбрать слот
             </div>

             <div v-if="errorMsg" class="mb-3 text-red-600 bg-red-50 p-3 rounded-xl text-sm border border-red-100 animate-pulse">
                {{ errorMsg }} <span v-if="errorMsg.includes('войти')"><router-link to="/login" class="underline font-bold">Войти</router-link></span>
             </div>
             <div v-if="successMsg" class="mb-3 text-green-600 bg-green-50 p-3 rounded-xl text-sm border border-green-100">
                {{ successMsg }}
             </div>

             <button @click="handleBooking" 
                     :disabled="isLoading || !hasSubscription || (!selectedSlot && authStore.state.token)"
                     class="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 transition-all shadow-lg active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed">
               <span v-if="isLoading">Запись...</span>
               <span v-else>
                   {{ selectedSlot ? `Записаться на ${selectedSlot.day} ${selectedSlot.time}` : 'Записаться на занятие' }}
               </span>
             </button>
        </div>
        
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, watch, computed } from 'vue';
import { authStore } from '../stores/auth';

const props = defineProps({
  gym: Object,
  isOpen: Boolean
});

const emit = defineEmits(['close']);

const isLoading = ref(false);
const errorMsg = ref('');
const successMsg = ref('');
const selectedSlot = ref(null);

// проверка наличия активной подписки
const hasSubscription = computed(() => {
    const user = authStore.state.user;
    if (!user || !user.subscription_expires_at) return false;
    return new Date(user.subscription_expires_at) > new Date();
});

const getImgUrl = (path) => {
    if (!path) return '/default_gym.jpg'; 
    if (path.startsWith('http')) return path; 
    return `http://localhost:3000${path}`;
};

watch(() => props.gym, () => {
    errorMsg.value = '';
    successMsg.value = '';
    selectedSlot.value = null;
});

const selectSlot = (slot) => {
    if (selectedSlot.value === slot) {
        selectedSlot.value = null;
    } else {
        selectedSlot.value = slot;
        errorMsg.value = '';
    }
};

const isSlotSelected = (slot) => {
    return selectedSlot.value === slot;
};

const handleBooking = async () => {
    if (!authStore.state.token) {
        errorMsg.value = 'Чтобы записаться, нужно войти в аккаунт.';
        return;
    }

    if (!hasSubscription.value) {
        errorMsg.value = 'У вас нет активного абонемента для записи.';
        return;
    }

    if (!selectedSlot.value) {
        errorMsg.value = 'Пожалуйста, выберите день и время в расписании.';
        return;
    }

    isLoading.value = true;
    errorMsg.value = '';
    successMsg.value = '';

    try {
        const response = await fetch('http://localhost:3000/api/gyms/book', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authStore.state.token}`
            },
            body: JSON.stringify({ 
                gymId: props.gym.id,
                day: selectedSlot.value.day,
                time: selectedSlot.value.time
            })
        });

        const data = await response.json();

        if (response.ok) {
            successMsg.value = `Вы записаны! (${selectedSlot.value.day}, ${selectedSlot.value.time}) ✅`;
            setTimeout(() => { emit('close') }, 2000);
        } else {
            errorMsg.value = data.message || 'Ошибка записи';
        }

    } catch (e) {
        errorMsg.value = 'Ошибка сети';
    } finally {
        isLoading.value = false;
    }
};
</script>

<style scoped>
.drawer-enter-active, .drawer-leave-active { transition: opacity 0.3s ease; }
.drawer-enter-from, .drawer-leave-to { opacity: 0; }
.drawer-enter-active > div:last-child, .drawer-leave-active > div:last-child { transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
.drawer-enter-from > div:last-child, .drawer-leave-to > div:last-child { transform: translateX(-100%); }
.drawer-enter-to > div:last-child { transform: translateX(0); }
</style>