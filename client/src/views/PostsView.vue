<template>
  <div class="min-h-screen bg-gray-100 pt-[100px] pb-20 px-4">
    <div class="max-w-2xl mx-auto">
      
      <div class="flex justify-between items-center mb-8">
          <h1 class="text-3xl font-bold text-gray-900">Сообщество 1Fit</h1>
          <button v-if="authStore.state.token" @click="showCreateModal = true"
                  class="bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold shadow-md hover:bg-indigo-700 transition flex items-center gap-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
              Написать
          </button>
      </div>

      <div v-if="loading" class="text-center py-10 text-gray-400">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
      </div>
      
      <div v-else>
          <PostCard 
              v-for="post in posts" 
              :key="post.id" 
              :post="post" 
              @toggle-like="handleLike" 
              @notify="handleNotify" 
          />
          
          <div v-if="posts.length === 0" class="text-center py-10 text-gray-400">
              Пока нет записей. Будьте первым!
          </div>
      </div>
    </div>

    <transition name="fade">
        <button v-show="showScrollTop" 
                @click="scrollToTop"
                class="fixed top-24 z-40 
                       right-4 md:right-8 
                       lg:right-auto lg:left-[calc(50%+22rem)] 
                       bg-indigo-600 text-white p-3 rounded-full shadow-xl 
                       hover:bg-indigo-700 transition-all transform hover:-translate-y-1 active:scale-95 
                       flex items-center justify-center border-2 border-white/20 backdrop-blur-sm">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
        </button>
    </transition>

    <div v-if="showCreateModal" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm" @click.self="closeModal">
        <div class="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl transform transition-all">
            <h3 class="text-xl font-bold mb-4 text-gray-800">Новая публикация</h3>
            
            <textarea v-model="newPostText" rows="4" placeholder="О чем хотите рассказать?" class="w-full border border-gray-200 rounded-xl p-3 mb-4 focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"></textarea>
            
            <div class="mb-4 relative" ref="dropdownRef">
                <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Отметить зал (необязательно)</label>
                <button @click="toggleDropdown" type="button" class="w-full border border-gray-200 rounded-xl p-3 text-left flex justify-between items-center bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none transition">
                    <span :class="selectedGymId ? 'text-gray-900 font-medium' : 'text-gray-400'">
                        {{ selectedGymName || 'Выберите зал' }}
                    </span>
                    <svg class="w-5 h-5 text-gray-400 transition-transform duration-200" :class="{'rotate-180': isDropdownOpen}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>

                <transition name="dropdown">
                    <div v-if="isDropdownOpen" class="absolute z-20 top-full left-0 w-full mt-2 bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[400px]">
                        <div class="p-3 border-b border-gray-100 sticky top-0 bg-white z-10">
                            <div class="relative">
                                <svg class="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                                <input v-model="searchQuery" type="text" placeholder="Поиск зала..." class="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition">
                            </div>
                        </div>
                        <div class="overflow-y-auto custom-scrollbar flex-grow p-2 space-y-1">
                            <div @click="selectTempGym(null)" class="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition hover:bg-gray-50" :class="{'bg-indigo-50': tempSelectedGymId === null}">
                                <div class="w-5 h-5 rounded-full border-2 flex items-center justify-center transition" :class="tempSelectedGymId === null ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300'">
                                    <svg v-if="tempSelectedGymId === null" class="w-3 h-3 text-white" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path></svg>
                                </div>
                                <span class="text-sm font-medium text-gray-600">Без отметки</span>
                            </div>
                            <div v-for="gym in filteredGyms" :key="gym.id" @click="selectTempGym(gym.id)" class="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition hover:bg-gray-50" :class="{'bg-indigo-50': tempSelectedGymId === gym.id}">
                                <div class="w-5 h-5 rounded-full border-2 flex items-center justify-center transition flex-shrink-0" :class="tempSelectedGymId === gym.id ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300'">
                                    <svg v-if="tempSelectedGymId === gym.id" class="w-3 h-3 text-white" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path></svg>
                                </div>
                                <span class="text-sm font-bold text-gray-800">{{ gym.name }}</span>
                            </div>
                            <div v-if="filteredGyms.length === 0" class="text-center text-gray-400 text-sm py-4">Ничего не найдено</div>
                        </div>
                        <div class="p-3 border-t border-gray-100 bg-gray-50 sticky bottom-0 z-10">
                            <button @click="confirmSelection" class="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition shadow-md active:scale-[0.98]">Применить</button>
                        </div>
                    </div>
                </transition>
            </div>

            <div class="mb-6">
                <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Фото</label>
                <input type="file" @change="e => newPostFile = e.target.files[0]" class="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer">
            </div>

            <div class="flex justify-end gap-3">
                <button @click="closeModal" class="text-gray-500 font-bold px-4 py-2 hover:bg-gray-100 rounded-lg transition">Отмена</button>
                <button @click="createPost" class="bg-indigo-600 text-white font-bold px-6 py-2 rounded-lg hover:bg-indigo-700 transition shadow-md">Опубликовать</button>
            </div>
        </div>
    </div>

    <StatusNotification :isOpen="notify.show" :message="notify.message" :type="notify.type" @close="notify.show = false" />

  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted, computed } from 'vue';
import { authStore } from '../stores/auth';
import PostCard from '../components/PostCard.vue';
import StatusNotification from '../components/StatusNotification.vue';

const posts = ref([]);
const gyms = ref([]);
const loading = ref(true);
const showCreateModal = ref(false);
const newPostText = ref('');
const newPostFile = ref(null);
const showScrollTop = ref(false);
const isDropdownOpen = ref(false);
const searchQuery = ref('');
const selectedGymId = ref(null);
const tempSelectedGymId = ref(null);
const dropdownRef = ref(null);

const notify = reactive({ show: false, message: '', type: 'error' });

const handleNotify = (type, msg) => {
    notify.type = type; notify.message = msg; notify.show = true; setTimeout(() => notify.show = false, 3000);
};

const checkScroll = () => {
    // показываем кнопку, если прокрутили больше 300px
    showScrollTop.value = window.scrollY > 300;
};

const scrollToTop = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth' // плавная прокрутка
    });
};

const fetchPosts = async () => {
    loading.value = true;
    try {
        const userId = authStore.state.user?.id || 0;
        const res = await fetch(`http://localhost:3000/api/posts?userId=${userId}`);
        if (res.ok) posts.value = await res.json();
    } catch (e) { console.error(e); }
    finally { loading.value = false; }
};

const fetchGyms = async () => {
    try {
        const res = await fetch('http://localhost:3000/api/gyms');
        if (res.ok) gyms.value = await res.json();
    } catch (e) { console.error(e); }
};

const filteredGyms = computed(() => {
    if (!searchQuery.value) return gyms.value;
    return gyms.value.filter(g => g.name.toLowerCase().includes(searchQuery.value.toLowerCase()));
});

const selectedGymName = computed(() => {
    if (!selectedGymId.value) return null;
    const gym = gyms.value.find(g => g.id === selectedGymId.value);
    return gym ? gym.name : null;
});

const toggleDropdown = () => {
    if (isDropdownOpen.value) {
        isDropdownOpen.value = false;
    } else {
        tempSelectedGymId.value = selectedGymId.value;
        isDropdownOpen.value = true;
    }
};

const selectTempGym = (id) => {
    tempSelectedGymId.value = id;
};

const confirmSelection = () => {
    selectedGymId.value = tempSelectedGymId.value;
    isDropdownOpen.value = false;
};

const closeModal = () => {
    showCreateModal.value = false;
    isDropdownOpen.value = false;
};

// закрытие при клике вне
const handleClickOutside = (event) => {
    if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
        isDropdownOpen.value = false;
    }
};

const handleLike = async (post) => {
    if (!authStore.state.token) { handleNotify('error', 'Войдите, чтобы лайкать'); return; }
    const wasLiked = post.is_liked;
    post.is_liked = !wasLiked;
    post.likes_count += wasLiked ? -1 : 1;
    try {
        await fetch(`http://localhost:3000/api/posts/${post.id}/like`, {
            method: 'POST', headers: { 'Authorization': `Bearer ${authStore.state.token}` }
        });
    } catch (e) { post.is_liked = wasLiked; post.likes_count += wasLiked ? 1 : -1; }
};

const createPost = async () => {
    if (!newPostText.value && !newPostFile.value) { handleNotify('error', 'Пост не может быть пустым'); return; }
    const formData = new FormData();
    formData.append('content', newPostText.value);
    if (newPostFile.value) formData.append('image', newPostFile.value);
    if (selectedGymId.value) formData.append('gymId', selectedGymId.value);

    try {
        const res = await fetch('http://localhost:3000/api/posts', {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${authStore.state.token}` },
            body: formData
        });
        if (res.ok) {
            closeModal();
            newPostText.value = ''; newPostFile.value = null; selectedGymId.value = null;
            handleNotify('success', 'Опубликовано!');
            fetchPosts();
        } else handleNotify('error', 'Ошибка публикации');
    } catch (e) { handleNotify('error', 'Ошибка сети'); }
};

onMounted(() => {
    fetchPosts();
    fetchGyms();
    // слушаем скролл
    window.addEventListener('scroll', checkScroll);
    document.addEventListener('click', handleClickOutside);
});

// удаляем слушатели при уходе со страницы
onUnmounted(() => {
    window.removeEventListener('scroll', checkScroll);
    document.removeEventListener('click', handleClickOutside);
});
</script>

<style scoped>

.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease, transform 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(20px); }

.dropdown-enter-active, .dropdown-leave-active { transition: all 0.2s ease; }
.dropdown-enter-from, .dropdown-leave-to { opacity: 0; transform: translateY(-10px); }

.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: #f3f4f6; }
.custom-scrollbar::-webkit-scrollbar-thumb { background-color: #d1d5db; border-radius: 20px; }
</style>