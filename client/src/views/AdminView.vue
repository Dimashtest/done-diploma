<template>
  <div class="min-h-screen bg-gray-100 pt-[100px] pb-10 px-4">
    <div class="max-w-7xl mx-auto">
      
      <div class="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 class="text-3xl font-bold text-gray-900">Панель Администратора 👑</h1>
        <router-link to="/profile" class="text-indigo-600 font-bold hover:underline">← Вернуться в профиль</router-link>
      </div>

      <div class="flex flex-wrap gap-3 mb-8 bg-white p-2 rounded-2xl shadow-sm inline-flex">
        <button v-for="tab in tabs" :key="tab.id"
                @click="activeTab = tab.id"
                :class="activeTab === tab.id ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-100'"
                class="px-6 py-3 rounded-xl font-bold transition text-sm md:text-base">
            {{ tab.name }}
        </button>
      </div>

      <div v-if="activeTab === 'requests'" class="bg-white rounded-3xl p-6 shadow-md">
          <h2 class="text-xl font-bold mb-6">Заявки на сотрудничество</h2>
          <div v-if="requests.length === 0" class="text-gray-400 italic">Нет новых заявок.</div>
          <table v-else class="w-full text-left border-collapse">
              <thead class="bg-gray-50 text-gray-500 text-xs uppercase"><tr class="border-b"><th class="p-4">ID</th><th class="p-4">Телефон</th><th class="p-4">Дата</th><th class="p-4">Действие</th></tr></thead>
              <tbody>
                  <tr v-for="req in requests" :key="req.id" class="border-b hover:bg-indigo-50/30">
                      <td class="p-4 text-sm">#{{ req.id }}</td>
                      <td class="p-4 font-bold text-indigo-700">{{ req.phone }}</td>
                      <td class="p-4 text-sm text-gray-500">{{ formatDate(req.created_at) }}</td>
                      <td class="p-4"><button @click="askDelete('partners', req.id)" class="text-red-500 font-bold hover:bg-red-50 px-3 py-1 rounded transition">Удалить</button></td>
                  </tr>
              </tbody>
          </table>
      </div>

      <div v-if="activeTab === 'gyms'" class="space-y-6">
          <div class="bg-white rounded-3xl p-6 shadow-md">
              <div class="flex justify-between items-center mb-6">
                  <h2 class="text-xl font-bold">Список залов</h2>
                  <button @click="openGymModal" class="bg-green-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-green-700 shadow-lg flex items-center gap-2 transition">
                      <span>+</span> Добавить зал
                  </button>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div v-for="gym in gyms" :key="gym.id" class="border p-4 rounded-xl flex items-center gap-4 relative group bg-white hover:shadow-lg transition">
                      <div class="w-16 h-16 bg-gray-200 rounded-lg bg-cover bg-center flex-shrink-0" :style="{backgroundImage: `url(${getImgUrl(gym.image)})`}"></div>
                      <div class="overflow-hidden">
                          <h3 class="font-bold text-gray-800 truncate">{{ gym.name }}</h3>
                          <p class="text-xs text-gray-500">{{ gym.type }}</p>
                          <p class="text-[10px] text-gray-400">ID: {{ gym.id }}</p>
                      </div>
                      <button @click="askDelete('gyms', gym.id)" class="absolute top-2 right-2 bg-white text-red-600 p-2 rounded-full hover:bg-red-50 shadow-sm border opacity-0 group-hover:opacity-100 transition" title="Удалить">🗑</button>
                  </div>
              </div>
          </div>
      </div>

      <div v-if="activeTab === 'bookings'" class="bg-white rounded-3xl p-6 shadow-md">
           <h2 class="text-xl font-bold mb-6">Журнал записей</h2>
           <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse min-w-[600px]">
                  <thead class="bg-gray-50 text-gray-500 text-xs uppercase">
                      <tr class="border-b"><th class="p-4">Клиент</th><th class="p-4">Зал</th><th class="p-4">День / Время</th><th class="p-4">Телефон</th><th class="p-4">Действие</th></tr>
                  </thead>
                  <tbody>
                      <tr v-for="b in allBookings" :key="b.id" class="border-b hover:bg-indigo-50/30">
                          <td class="p-4"><p class="font-bold text-gray-900">{{ b.full_name || b.username }}</p></td>
                          <td class="p-4 text-sm">{{ b.gym_name }}</td>
                          <td class="p-4"><span class="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-xs font-bold">{{ b.selected_day }} {{ b.selected_time }}</span></td>
                          <td class="p-4 text-sm font-mono">{{ b.phone || '-' }}</td>
                          <td class="p-4"><button @click="askDelete('bookings', b.id)" class="text-red-500 hover:text-red-700 font-bold px-3 py-1 rounded hover:bg-red-50">✕</button></td>
                      </tr>
                  </tbody>
              </table>
          </div>
      </div>

      <div v-if="activeTab === 'subscribers'" class="bg-white rounded-3xl p-6 shadow-md">
           <h2 class="text-xl font-bold mb-6">Активные подписки</h2>
           <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                  <thead class="bg-gray-50 text-gray-500 text-xs uppercase"><tr class="border-b"><th class="p-4">Пользователь</th><th class="p-4">Тариф (ID)</th><th class="p-4">Истекает</th><th class="p-4">Действие</th></tr></thead>
                  <tbody>
                      <tr v-for="sub in subscribers" :key="sub.id" class="border-b hover:bg-green-50/30">
                          <td class="p-4"><div class="font-bold">{{ sub.full_name || sub.username }}</div><div class="text-xs text-gray-400">{{ sub.email }}</div></td>
                          <td class="p-4 text-center font-bold">{{ sub.subscription_plan_id }}</td>
                          <td class="p-4 text-sm text-green-600 font-mono">{{ formatDate(sub.subscription_expires_at) }}</td>
                          <td class="p-4"><button @click="askCancelSub(sub.id)" class="text-xs bg-red-100 text-red-600 px-3 py-1 rounded hover:bg-red-200 transition">Аннулировать</button></td>
                      </tr>
                  </tbody>
              </table>
          </div>
      </div>

      <div v-if="activeTab === 'posts'" class="bg-white rounded-3xl p-6 shadow-md">
          <h2 class="text-xl font-bold mb-6">Модерация постов</h2>
          
          <div v-if="posts.length === 0" class="text-gray-400 italic">Нет постов.</div>
          
          <div v-else class="overflow-x-auto">
              <table class="w-full text-left border-collapse min-w-[600px]">
                  <thead class="bg-gray-50 text-gray-500 text-xs uppercase">
                      <tr class="border-b">
                          <th class="p-4 w-1/6">Автор</th>
                          <th class="p-4 w-1/3">Контент</th>
                          <th class="p-4">Фото</th>
                          <th class="p-4">Инфо</th>
                          <th class="p-4 text-right">Действие</th>
                      </tr>
                  </thead>
                  <tbody>
                      <tr v-for="post in posts" :key="post.id" class="border-b hover:bg-red-50/10 transition">
                          
                          <td class="p-4 font-bold text-sm text-gray-800 align-top">
                              {{ post.username }}
                          </td>
                          
                          <td class="p-4 text-sm align-top">
                              <div class="line-clamp-2 max-w-xs text-gray-700 font-medium" :title="post.content">
                                  {{ post.content }}
                              </div>
                              <div class="text-[10px] text-gray-400 mt-1">
                                  {{ formatDate(post.created_at) }}
                              </div>
                          </td>
                          
                          <td class="p-4 align-top">
                              <div v-if="post.image_url" 
                                   class="w-12 h-12 rounded-lg bg-gray-200 bg-cover bg-center border border-gray-100 shadow-sm" 
                                   :style="{backgroundImage: `url(${getImgUrl(post.image_url)})`}">
                              </div>
                              <span v-else class="text-xs text-gray-300 italic">Нет фото</span>
                          </td>
                          
                          <td class="p-4 text-sm text-gray-500 align-top">
                              👁 {{ post.views }}
                          </td>
                          
                          <td class="p-4 text-right align-top">
                              <button @click="askDelete('posts', post.id)" 
                                      class="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg font-bold text-xs transition border border-red-100">
                                  Удалить
                              </button>
                          </td>
                      </tr>
                  </tbody>
              </table>
          </div>
      </div>

    </div>

    <div v-if="showGymModal" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" @click.self="showGymModal = false">
        <div class="bg-white rounded-2xl p-8 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto custom-scrollbar">
            <h2 class="text-2xl font-bold mb-6">Добавить новый зал</h2>
            
            <form @submit.prevent="handleAddGym" class="space-y-4">
                <div><label class="text-xs font-bold text-gray-500">Название</label><input v-model="gymForm.name" required class="w-full border rounded-lg p-2"></div>
                <div><label class="text-xs font-bold text-gray-500">Тип (например: Йога)</label><input v-model="gymForm.type" required class="w-full border rounded-lg p-2"></div>
                
                <div class="grid grid-cols-2 gap-4">
                    <div><label class="text-xs font-bold text-gray-500">Lat</label><input v-model="gymForm.lat" required type="number" step="any" class="w-full border rounded-lg p-2" placeholder="43.2..."></div>
                    <div><label class="text-xs font-bold text-gray-500">Lng</label><input v-model="gymForm.lng" required type="number" step="any" class="w-full border rounded-lg p-2" placeholder="76.9..."></div>
                </div>
                
                <div><label class="text-xs font-bold text-gray-500">Описание</label><textarea v-model="gymForm.description" class="w-full border rounded-lg p-2"></textarea></div>
                
                <div class="bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <label class="text-xs font-bold text-gray-500 mb-2 block">Расписание</label>
                    
                    <div class="flex gap-2 mb-3">
                        <select v-model="tempSlot.day" class="border rounded-lg p-2 text-sm">
                            <option v-for="d in daysOfWeek" :key="d" :value="d">{{ d }}</option>
                        </select>
                        <input v-model="tempSlot.time" type="time" step="1800" class="border rounded-lg p-2 text-sm">
                        <button type="button" @click="addScheduleSlot" class="bg-indigo-600 text-white px-3 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700">+</button>
                    </div>

                    <div v-if="gymForm.schedule.length > 0" class="flex flex-wrap gap-2">
                        <div v-for="(slot, idx) in gymForm.schedule" :key="idx" 
                             class="bg-white border border-gray-200 px-3 py-1 rounded-lg text-sm flex items-center gap-2 shadow-sm">
                            <span class="font-bold text-gray-700">{{ slot.day }}</span>
                            <span class="text-indigo-600 font-mono">{{ slot.time }}</span>
                            <button type="button" @click="removeScheduleSlot(idx)" class="text-red-400 hover:text-red-600 font-bold">×</button>
                        </div>
                    </div>
                    <div v-else class="text-xs text-gray-400 italic">Расписание пока пустое</div>
                </div>

                <div><label class="text-xs font-bold text-gray-500">Фотография</label><input type="file" @change="e => gymForm.file = e.target.files[0]" class="w-full text-sm mt-1"></div>

                <div class="pt-4 flex gap-3">
                    <button type="button" @click="showGymModal = false" class="flex-1 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 font-bold">Отмена</button>
                    <button type="submit" class="flex-1 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 font-bold">Создать</button>
                </div>
            </form>
        </div>
    </div>

    <ConfirmModal :isOpen="showConfirm" :title="confirmTitle" :message="confirmMessage" :confirmText="confirmBtnText" @close="showConfirm = false" @confirm="executeConfirm" />
    <StatusNotification :isOpen="notify.show" :message="notify.message" :type="notify.type" @close="notify.show = false" />

  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue';
import { authStore } from '../stores/auth';
import ConfirmModal from '../components/ConfirmModal.vue';
import StatusNotification from '../components/StatusNotification.vue';

const tabs = [
    { id: 'requests', name: 'Заявки' },
    { id: 'bookings', name: 'Записи' },
    { id: 'subscribers', name: 'Подписки' },
    { id: 'gyms', name: 'Залы' },
    { id: 'posts', name: 'Посты' },
];
const activeTab = ref('requests');
const requests = ref([]);
const gyms = ref([]);
const allBookings = ref([]);
const subscribers = ref([]);
const posts = ref([]);
const showGymModal = ref(false);
const daysOfWeek = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const tempSlot = reactive({ day: 'Пн', time: '10:00' });

const gymForm = reactive({ 
    name: '', type: '', lat: '', lng: '', description: '', 
    file: null, 
    schedule: [] // массив расписания
});

// уведомления и модалки
const notify = reactive({ show: false, message: '', type: 'success' });
const showNotify = (type, msg) => { notify.type = type; notify.message = msg; notify.show = true; setTimeout(() => notify.show = false, 3000); };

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
const executeConfirm = async () => { if (confirmAction) await confirmAction(); showConfirm.value = false; };

const getImgUrl = (path) => path?.startsWith('http') ? path : `http://localhost:3000${path}`;
const formatDate = (d) => new Date(d).toLocaleDateString('ru-RU');

const daysOrder = { 'Пн': 1, 'Вт': 2, 'Ср': 3, 'Чт': 4, 'Пт': 5, 'Сб': 6, 'Вс': 7 };

const addScheduleSlot = () => {
    // проверка на пустоту
    if (!tempSlot.time) return;

    // проверка на интервал 30 минут (защита от ручного ввода 10:01)
    const [hours, minutes] = tempSlot.time.split(':').map(Number);
    if (minutes % 30 !== 0) {
        showNotify('error', 'Время должно быть кратно 30 мин (00 или 30)');
        return;
    }

    // проверка на дубликаты
    const exists = gymForm.schedule.find(s => 
        s.day === tempSlot.day && s.time === tempSlot.time
    );

    if (exists) {
        showNotify('error', 'Это время уже добавлено!');
        return;
    }

    // добавление
    gymForm.schedule.push({ day: tempSlot.day, time: tempSlot.time });

    // автоматическая сортировка (Сначала дни недели, потом время)
    gymForm.schedule.sort((a, b) => {
        const dayDiff = daysOrder[a.day] - daysOrder[b.day];
        if (dayDiff !== 0) return dayDiff; // сначала сортируем по дню
        return a.time.localeCompare(b.time); // внутри дня сортируем по времени
    });
};

const removeScheduleSlot = (index) => {
    gymForm.schedule.splice(index, 1);
};

const openGymModal = () => {
    // сброс формы перед открытием
    gymForm.name = ''; gymForm.type = ''; gymForm.lat = ''; gymForm.lng = ''; gymForm.description = ''; gymForm.file = null;
    gymForm.schedule = []; // очищаем расписание
    showGymModal.value = true;
};

const handleAddGym = async () => {
    if (gymForm.schedule.length === 0) {
        showNotify('error', 'Добавьте хотя бы одно время в расписание!');
        return;
    }

    const formData = new FormData();
    formData.append('name', gymForm.name);
    formData.append('type', gymForm.type);
    formData.append('lat', gymForm.lat);
    formData.append('lng', gymForm.lng);
    formData.append('description', gymForm.description);
    formData.append('schedule', JSON.stringify(gymForm.schedule));
    formData.append('disciplines', JSON.stringify([gymForm.type]));
    if (gymForm.file) formData.append('image', gymForm.file);

    try {
        const res = await fetch('http://localhost:3000/api/gyms', {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${authStore.state.token}` },
            body: formData
        });
        if (res.ok) {
            showNotify('success', 'Зал добавлен!');
            showGymModal.value = false;
            fetchData();
        } else {
            showNotify('error', 'Ошибка при создании');
        }
    } catch (e) { showNotify('error', 'Ошибка сети'); }
};

// апи загрузки и удаления
const fetchData = async () => {
    const headers = { 'Authorization': `Bearer ${authStore.state.token}` };
    try {
        if (activeTab.value === 'requests') {
            const res = await fetch('http://localhost:3000/api/admin/partners', { headers });
            if (res.ok) requests.value = await res.json();
        }
        if (activeTab.value === 'gyms') {
            const res = await fetch('http://localhost:3000/api/gyms');
            if (res.ok) gyms.value = await res.json();
        }
        if (activeTab.value === 'bookings') {
            const res = await fetch('http://localhost:3000/api/admin/bookings', { headers });
            if (res.ok) allBookings.value = await res.json();
        }
        if (activeTab.value === 'subscribers') {
            const res = await fetch('http://localhost:3000/api/admin/subscribers', { headers });
            if (res.ok) subscribers.value = await res.json();
        }
        if (activeTab.value === 'posts') {
            const res = await fetch('http://localhost:3000/api/admin/posts', { headers });
            if (res.ok) posts.value = await res.json();
        }
    } catch (e) { console.error(e); }
};

const deleteItem = async (type, id) => {
    const headers = { 'Authorization': `Bearer ${authStore.state.token}` };
    let url = `http://localhost:3000/api/admin/${type}/${id}`;
    if (type === 'gyms') url = `http://localhost:3000/api/gyms/${id}`;
    if (type === 'posts') url = `http://localhost:3000/api/admin/posts/${id}`;

    try {
        const res = await fetch(url, { method: 'DELETE', headers });
        if (res.ok) {
            showNotify('success', 'Успешно удалено!');
            fetchData();
        } else showNotify('error', 'Ошибка удаления');
    } catch (e) { showNotify('error', 'Ошибка сети'); }
};

const askDelete = (type, id) => {
    let msg = 'Это действие необратимо.';
    if (type === 'gyms') msg = 'Внимание! Удаление зала удалит все записи.';
    openConfirm('Удалить?', msg, () => deleteItem(type, id));
};

const askCancelSub = (id) => {
    openConfirm('Аннулировать?', 'Пользователь потеряет доступ.', async () => {
        try {
            await fetch(`http://localhost:3000/api/admin/subscribers/${id}/cancel`, {
                method: 'POST', headers: { 'Authorization': `Bearer ${authStore.state.token}` }
            });
            showNotify('success', 'Отменено');
            fetchData();
        } catch (e) { showNotify('error', 'Ошибка'); }
    }, 'Аннулировать');
};

watch(activeTab, fetchData);
onMounted(fetchData);
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 5px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background-color: #d1d5db; border-radius: 10px; }
</style>