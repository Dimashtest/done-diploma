<template>
  <div class="min-h-screen bg-gray-50 pt-[100px] pb-20 px-4">
    <div class="max-w-6xl mx-auto space-y-8">
      
      <div class="flex justify-between items-center">
          <div class="flex items-center gap-4">
              <h1 class="text-3xl font-bold text-gray-900">Личный кабинет</h1>
              <router-link v-if="isAdmin" to="/admin" 
                 class="bg-gray-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-black transition flex items-center gap-2 shadow-md">
                  <span>👑 Админка</span>
              </router-link>
          </div>

          <button @click="confirmLogout" class="flex items-center gap-2 text-red-500 hover:text-red-700 font-bold transition text-sm uppercase tracking-wider bg-red-50 px-4 py-2 rounded-xl">
              <span>Выйти</span>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
          </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        <div class="lg:col-span-2 space-y-8">
            
            <div class="bg-white rounded-[32px] p-8 md:p-10 shadow-sm border border-gray-100">
                <div class="flex flex-col md:flex-row gap-10 items-start">
                    <div class="flex flex-col items-center space-y-3 flex-shrink-0 mx-auto md:mx-0">
                        <div @click="triggerFileInput" class="w-32 h-32 rounded-full overflow-hidden border-[6px] border-gray-50 shadow-inner bg-gray-200 relative group cursor-pointer">
                            <img v-if="avatarPreview || user?.avatar_url" :src="avatarPreview || getImgUrl(user.avatar_url)" class="w-full h-full object-cover">
                            <div v-else class="w-full h-full flex items-center justify-center text-4xl text-gray-400 font-bold bg-gray-200">{{ userInitials }}</div>
                            <div class="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-200">
                                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                            </div>
                        </div>
                        <input type="file" ref="fileInputRef" @change="handleFileChange" class="hidden" accept="image/*">
                        <p class="text-xs text-gray-400 text-center">Нажмите для смены фото</p>
                    </div>
                    <div class="flex-grow w-full">
                        <h2 class="text-xl font-bold mb-6 text-gray-900">Мои данные</h2>
                         <form @submit.prevent="handleUpdateProfile" class="space-y-5">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div><label class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 block">Никнейм</label><input type="text" :value="user?.username" disabled class="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-gray-500 font-medium"></div>
                                <div><label class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 block">Email</label><input type="text" :value="user?.email" disabled class="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-gray-500 font-medium"></div>
                                <div><label class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 block">Имя Фамилия</label><input type="text" v-model="form.full_name" class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none font-medium transition-all"></div>
                                <div><label class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 block">Телефон</label><input type="text" v-model="form.phone" class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none font-medium transition-all"></div>
                            </div>
                            <div class="flex justify-end pt-2">
                                <button type="submit" :disabled="loading" class="bg-indigo-600 text-white px-8 py-3 rounded-xl hover:bg-indigo-700 transition font-bold shadow-lg shadow-indigo-200 disabled:opacity-50">
                                    {{ loading ? 'Сохранение...' : 'Сохранить данные' }}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <div class="bg-white rounded-[32px] p-8 md:p-10 shadow-sm border border-gray-100">
                <h2 class="text-xl font-bold mb-6 flex items-center gap-3 text-gray-900">
                     <span class="bg-green-100 p-1.5 rounded-lg text-green-600">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
                     </span>
                    Моя подписка
                </h2>
                <div v-if="hasActiveSubscription" class="bg-[#10B981] p-8 rounded-2xl text-white shadow-lg relative overflow-hidden">
                    <div class="absolute right-[-20px] top-[-20px] bg-white/10 w-40 h-40 rounded-full blur-2xl"></div>
                    <div class="relative z-10">
                        <h3 class="text-3xl font-bold mb-2 flex items-center gap-3">
                            Активна 
                            <svg class="w-8 h-8 bg-white text-green-500 rounded-full p-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
                        </h3>
                        <p class="text-lg opacity-90 mb-6 font-medium">Спасибо, что тренируетесь с нами!</p>
                        <div class="inline-block bg-white/20 backdrop-blur-sm px-5 py-2 rounded-xl font-mono text-sm font-bold tracking-wide border border-white/30">
                            Действует до: {{ formatDate(user.subscription_expires_at) }}
                        </div>
                    </div>
                </div>
                <div v-else class="py-10 px-6 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center">
                    <p class="text-gray-500 mb-6 text-lg">Нет активной подписки</p>
                    <router-link to="/prices" class="bg-indigo-600 text-white px-10 py-3 rounded-xl hover:bg-indigo-700 transition font-bold shadow-md hover:shadow-xl transform hover:-translate-y-0.5">
                        Купить абонемент
                    </router-link>
                </div>
            </div>
            
            <div class="bg-white rounded-[32px] p-8 md:p-10 shadow-sm border border-gray-100">
                <h2 class="text-xl font-bold mb-6 flex items-center gap-3 text-gray-900">
                    <span class="bg-blue-100 p-1.5 rounded-lg text-blue-600">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    </span>
                    Мои занятия
                </h2>
                <div v-if="loadingBookings" class="flex justify-center py-8">
                    <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                </div>
                <div v-else-if="bookings.length === 0" class="text-center py-10 text-gray-400 italic bg-gray-50 rounded-2xl">
                    Вы пока никуда не записались. <br>
                    <router-link to="/gyms" class="text-indigo-600 font-bold underline mt-2 inline-block">Выбрать зал</router-link>
                </div>
                <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div v-for="booking in bookings" :key="booking.id" class="flex gap-5 p-5 border border-gray-100 rounded-2xl bg-white hover:shadow-md transition relative group">
                         <div class="w-20 h-20 rounded-xl bg-gray-100 bg-cover bg-center flex-shrink-0 shadow-sm"
                              :style="{ backgroundImage: `url(${getImgUrl(booking.image_url)})` }"></div>
                         <div class="flex-grow min-w-0">
                             <h4 class="font-bold text-gray-900 leading-tight mb-1 truncate">{{ booking.name }}</h4>
                             <p class="text-xs text-gray-500 mb-3">{{ booking.type }}</p>
                             <div class="flex items-center gap-2">
                                 <span class="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-lg border border-indigo-100">
                                     {{ booking.selected_day }} — {{ booking.selected_time }}
                                 </span>
                             </div>
                             <p class="text-[10px] text-gray-400 mt-2">
                                 Записан: {{ new Date(booking.booking_date).toLocaleDateString('ru-RU') }}
                             </p>
                         </div>
                         <button @click="askCancelBooking(booking.id)" 
                                 class="absolute top-3 right-3 text-gray-300 hover:text-red-500 bg-white hover:bg-red-50 p-1.5 rounded-full transition border border-gray-100 shadow-sm md:opacity-0 md:group-hover:opacity-100"
                                 title="Отменить запись">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                         </button>
                    </div>
                </div>
            </div>
        </div>

        <div class="lg:col-span-1 bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 h-fit sticky top-24">
            <h2 class="text-xl font-bold mb-6 flex items-center gap-3 text-gray-900">
                <span class="bg-orange-100 p-1.5 rounded-lg text-orange-500">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                </span>
                Смена пароля
            </h2>
            <form @submit.prevent="handleChangePassword" class="space-y-5">
                <div>
                    <label class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 block">Текущий</label>
                    <input type="password" v-model="passForm.old" required class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition text-sm">
                </div>
                <div>
                    <label class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 block">Новый</label>
                    <input type="password" v-model="passForm.new" required minlength="8" class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition text-sm">
                </div>
                <button type="submit" :disabled="loading" class="w-full bg-white border-2 border-orange-500 text-orange-500 font-bold py-3 rounded-xl hover:bg-orange-50 transition mt-4 disabled:opacity-50 text-sm">
                    Обновить пароль
                </button>
            </form>
        </div>

      </div>
    </div>

    <ConfirmModal 
        :isOpen="showConfirm" 
        :title="confirmTitle"
        :message="confirmMessage"
        :confirmText="confirmBtnText" 
        @close="showConfirm = false"
        @confirm="executeConfirm"
    />

    <StatusNotification 
        :isOpen="notify.show"
        :message="notify.message"
        :type="notify.type"
        @close="notify.show = false"
    />

  </div>
</template>

<script setup>
import { reactive, computed, ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { authStore } from '../stores/auth';
import ConfirmModal from '../components/ConfirmModal.vue';
import StatusNotification from '../components/StatusNotification.vue';

const router = useRouter();
const user = computed(() => authStore.state.user); 
const isAdmin = computed(() => user.value?.role === 'admin');

const loading = ref(false);
const fileInputRef = ref(null);
const avatarPreview = ref(null);
const bookings = ref([]);
const loadingBookings = ref(false);
const form = reactive({ full_name: '', phone: '' });
const passForm = reactive({ old: '', new: '' });

// уведомления
const notify = reactive({ show: false, message: '', type: 'success' });
const showNotify = (type, msg) => {
    notify.type = type;
    notify.message = msg;
    notify.show = true;
    setTimeout(() => notify.show = false, 3000);
};

// потверждение
const showConfirm = ref(false);
const confirmTitle = ref('');
const confirmMessage = ref('');
const confirmBtnText = ref('Удалить');
let confirmAction = null;

const openConfirm = (title, msg, action, btnText = 'Удалить') => {
    confirmTitle.value = title;
    confirmMessage.value = msg;
    confirmAction = action;
    confirmBtnText.value = btnText;
    showConfirm.value = true;
};

const executeConfirm = async () => {
    if (confirmAction) await confirmAction();
    showConfirm.value = false;
};

const getImgUrl = (path) => {
    if (!path) return '/default_avatar.jpg';
    if (path.startsWith('http')) return path; 
    return `http://localhost:3000${path}`;
};

const userInitials = computed(() => (user.value?.username || 'U').substring(0, 2).toUpperCase());

const hasActiveSubscription = computed(() => {
    if (!user.value?.subscription_expires_at) return false;
    return new Date(user.value.subscription_expires_at) > new Date();
});

const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('ru-RU', { year: 'numeric', month: 'long', day: 'numeric' });
};

const triggerFileInput = () => fileInputRef.value.click();

const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => avatarPreview.value = e.target.result;
    reader.readAsDataURL(file);
    
    const ok = await authStore.uploadAvatar(file);
    if (ok) showNotify('success', 'Фото обновлено');
    else {
        showNotify('error', 'Ошибка загрузки');
        avatarPreview.value = null;
    }
};

const handleUpdateProfile = async () => {
    loading.value = true;
    const ok = await authStore.updateProfile(form.full_name, form.phone);
    loading.value = false;
    if (ok) showNotify('success', 'Данные сохранены');
    else showNotify('error', 'Ошибка сохранения');
};

const handleChangePassword = async () => {
    loading.value = true;
    const ok = await authStore.changePassword(passForm.old, passForm.new);
    loading.value = false;
    if (ok) {
        showNotify('success', 'Пароль изменен');
        passForm.old = '';
        passForm.new = '';
    } else {
        showNotify('error', authStore.state.error || 'Ошибка');
    }
};

const confirmLogout = () => {
    openConfirm(
        'Выйти из аккаунта?', 
        'Вам придется снова войти.', 
        () => {
            authStore.logout();
            router.push('/');
        },
        'Выйти'
    );
};

const askCancelBooking = (id) => {
    openConfirm(
        'Отменить запись?', 
        'Это освободит место.', 
        async () => {
            try {
                const res = await fetch(`http://localhost:3000/api/user/bookings/${id}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${authStore.state.token}` }
                });
                if (res.ok) {
                    bookings.value = bookings.value.filter(b => b.id !== id);
                    showNotify('success', 'Запись отменена');
                } else showNotify('error', 'Ошибка отмены');
            } catch (e) { showNotify('error', 'Ошибка сети'); }
        },
        'Отменить'
    );
};

const fetchBookings = async () => {
    loadingBookings.value = true;
    try {
        const res = await fetch('http://localhost:3000/api/user/bookings', {
            headers: { 'Authorization': `Bearer ${authStore.state.token}` }
        });
        if (res.ok) bookings.value = await res.json();
    } catch (e) { console.error(e); }
    finally { loadingBookings.value = false; }
};

onMounted(async () => {
    await authStore.refreshUser();
    if (user.value) {
        form.full_name = user.value.full_name || '';
        form.phone = user.value.phone || '';
        fetchBookings();
    }
});
</script>