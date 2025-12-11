<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-end p-4">
    
    <div class="fixed inset-0 bg-black bg-opacity-50 transition-opacity" @click="closeModal"></div>

    <div class="bg-white rounded-3xl shadow-2xl w-full max-w-sm md:h-[80vh] h-[85vh]
                flex flex-col relative overflow-hidden transform transition-all duration-300 chat-modal-content"
         :class="{ 'scale-100 opacity-100': isOpen, 'scale-95 opacity-0': !isOpen }">
      
      <div class="bg-[#4044F4] text-white p-6 rounded-t-3xl relative flex-shrink-0">
        <button @click="closeModal" class="absolute top-4 right-4 text-white hover:text-gray-200">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
        
        <div class="flex items-center mb-4">
          <img src="/favicon.svg" alt="1FIT" class="h-6 mr-3 bg-white rounded-full"> 
          <div class="flex -space-x-2 mr-4">
            <img class="w-8 h-8 rounded-full border-2 border-white" src="https://placehold.co/32x32/1E40AF/ffffff?text=AI" alt="AI">
            <div class="w-8 h-8 rounded-full border-2 border-white bg-indigo-500 flex items-center justify-center text-xs">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.913 9.913 0 01-3.002-.596l-3.323 1.108A4.992 4.992 0 013 17.5V14c-1.549-1.956-2.002-4.148-1.998-6.002C1.03 4.03 5.03 0 9.03 0S19 4.03 19 8c0 2.97-1.804 5.56-4.4 6.64"></path></svg>
            </div>
          </div>
        </div>

        <h2 class="text-3xl font-extrabold mb-2">Привет, {{ displayName }}! 👋</h2>
        <p class="text-xl font-bold">Фитнес-тренер AI на связи.</p>
      </div>

      <div class="flex-grow overflow-y-auto p-4 flex flex-col bg-white custom-scrollbar">
        
        <div v-if="activeTab === 'home'">
          <button class="w-full bg-indigo-500 text-white font-semibold py-3 px-4 rounded-xl mb-4 flex items-center justify-between hover:bg-indigo-600 transition shadow-md"
                  @click="goToChat">
            <span>Начать чат с AI</span>
            <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
          </button>

          <div class="relative mb-4">
            <input type="text" v-model="searchTerm" @input="filterArticles"
                   placeholder="Поиск вопроса..."
                   class="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50">
            <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>

          <div class="space-y-3">
             <p v-if="filteredArticles.length === 0 && searchTerm" class="text-gray-500 text-center py-4 text-sm">
              Ничего не найдено. <span class="text-indigo-600 cursor-pointer" @click="goToChat">Спросите у AI!</span>
            </p>

            <div v-for="article in filteredArticles" :key="article.id" 
                 class="border border-gray-100 rounded-xl overflow-hidden shadow-sm transition-shadow hover:shadow-md">
              <button @click="toggleArticle(article.id)" 
                      class="w-full flex items-center justify-between bg-white p-4 text-left focus:outline-none">
                <div class="flex items-center">
                    <span class="text-xl mr-3">{{ article.emoji }}</span>
                    <span class="text-gray-800 font-medium text-sm leading-snug">{{ article.title }}</span>
                </div>
                <svg class="w-4 h-4 text-gray-400 transform transition-transform duration-200 ml-2 flex-shrink-0" 
                     :class="{ 'rotate-180': expandedArticleId === article.id }"
                     fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              <transition name="slide-fade">
                  <div v-if="expandedArticleId === article.id" class="bg-indigo-50 p-4 border-t border-indigo-100 text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                    {{ article.answer }}
                  </div>
              </transition>
            </div>
          </div>
        </div>

        <div v-if="activeTab === 'chat'" class="flex flex-col h-full">
          <div class="flex-grow overflow-y-auto text-sm space-y-4 pb-4 pr-1 scroll-container">
            <p v-if="!chatHistory.length && !isLoading" class="text-center text-gray-500 italic p-4 bg-gray-50 rounded-lg mt-10">
                Привет! Я ваш персональный фитнес-помощник.
            </p>

            <div v-for="(message, index) in chatHistory" :key="index">
              <div v-if="message.role === 'user'" class="flex justify-end">
                <div class="bg-indigo-500 text-white p-3 rounded-tl-xl rounded-tr-3xl rounded-bl-3xl max-w-[85%] shadow-sm">
                  {{ message.prompt }}
                </div>
              </div>
              <div v-if="message.role === 'ai'" class="flex justify-start">
                <div class="bg-gray-100 text-gray-800 p-3 rounded-tl-3xl rounded-tr-xl rounded-br-3xl max-w-[85%] shadow-sm">
                  <p class="mb-2 whitespace-pre-wrap leading-relaxed">{{ message.response }}</p>
                </div>
              </div>
            </div>

            <div v-if="isLoading" class="flex justify-start">
                <div class="bg-gray-100 p-3 rounded-tl-3xl rounded-tr-xl rounded-br-3xl shadow-sm">
                    <div class="flex items-center space-x-1">
                        <div class="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
                        <div class="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-100"></div>
                        <div class="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-200"></div>
                    </div>
                </div>
            </div>
            
            <div v-if="!authStore.state.token && chatHistory.length > 0" class="text-center text-xs text-yellow-700 bg-yellow-50 border border-yellow-200 p-3 rounded-xl mt-4">
                История не сохраняется для гостей. <router-link to="/login" class="font-bold underline" @click="closeModal">Войти</router-link>
            </div>
          </div>

          <div class="mt-auto pt-2 bg-white">
            <div class="flex items-end border border-gray-300 rounded-2xl p-1 focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
                <textarea 
                    v-model="currentMessage"
                    @keydown.enter.prevent="sendMessage"
                    :disabled="isLoading"
                    rows="1"
                    placeholder="Напишите вопрос..." 
                    class="flex-grow bg-transparent border-none focus:ring-0 resize-none py-3 px-3 max-h-24 text-sm"
                ></textarea>
                <button @click="sendMessage"
                        :disabled="!currentMessage.trim() || isLoading"
                        class="mb-1 mr-1 p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition disabled:opacity-50">
                   <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                </button>
            </div>
          </div>
        </div>
      </div>

      <div class="border-t border-gray-200 p-3 flex justify-around bg-white flex-shrink-0 z-10">
        <button @click="activeTab = 'home'" 
                class="flex flex-col items-center justify-center w-1/2 py-1 rounded-xl transition-colors"
                :class="activeTab === 'home' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-400 hover:text-gray-600'">
          <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
          <span class="text-xs font-semibold">Главная</span>
        </button>
        <div class="w-px bg-gray-200 mx-2"></div>
        <button @click="activeTab = 'chat'" 
                class="flex flex-col items-center justify-center w-1/2 py-1 rounded-xl transition-colors"
                :class="activeTab === 'chat' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-400 hover:text-gray-600'">
          <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
          <span class="text-xs font-semibold">AI Чат</span>
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick, computed } from 'vue';
import { authStore } from '../stores/auth'; 

const props = defineProps({ isOpen: Boolean });
const emit = defineEmits(['close']);

const BACKEND_URL = 'http://localhost:3000'; 

const activeTab = ref('home');
const chatHistory = ref([]); 
const currentMessage = ref('');
const isLoading = ref(false);

const displayName = computed(() => {
    const user = authStore.state.user;
    if (user && user.username) return user.username;
    if (user && user.name) return user.name;
    return 'Гость';
});

// загрузка истории чата
const fetchChatHistory = async () => {
    // проверка токена, если нет то не загружаем
    if (!authStore.state.token) {
        chatHistory.value = [];
        return;
    }

    try {
        isLoading.value = true;
        const response = await fetch(`${BACKEND_URL}/api/chat/history`, {
            headers: {
                'Authorization': `Bearer ${authStore.state.token}`,
                'Content-Type': 'application/json'
            }
        });

        if (response.ok) {
            const data = await response.json();
            chatHistory.value = data.history.map(item => ({
                role: item.role === 'user' ? 'user' : 'ai',
                response: item.content, 
                prompt: item.content    
            }));
            await nextTick(scrollToBottom);
        } else if (response.status === 401) {
            // если токен есть, но сервер его не принял
            chatHistory.value = [];
        }
    } catch (error) {
        console.error('History error', error);
    } finally {
        isLoading.value = false;
    }
};

// отправка
const sendMessage = async () => {
    const prompt = currentMessage.value.trim();
    if (!prompt || isLoading.value) return;

    // Сразу показываем сообщение юзера
    chatHistory.value.push({ role: 'user', prompt: prompt });
    currentMessage.value = ''; 
    isLoading.value = true;
    await nextTick(scrollToBottom);

    try {
        const headers = { 'Content-Type': 'application/json' };
        // Добавляем токен ТОЛЬКО если он есть
        if (authStore.state.token) {
            headers['Authorization'] = `Bearer ${authStore.state.token}`;
        }

        const response = await fetch(`${BACKEND_URL}/api/chat`, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify({ prompt })
        });

        const data = await response.json();
        chatHistory.value.push({ role: 'ai', response: data.response });

    } catch (error) {
        chatHistory.value.push({ role: 'ai', response: 'Ошибка соединения с сервером.' });
    } finally {
        isLoading.value = false;
        await nextTick(scrollToBottom);
    }
};

const scrollToBottom = () => {
    const container = document.querySelector('.scroll-container');
    if (container) container.scrollTop = container.scrollHeight;
};

// сброс при смене юзера
watch(() => authStore.state.user?.id, (newId, oldId) => {
    if (newId !== oldId) {
        chatHistory.value = [];
        activeTab.value = 'home';
    }
});

watch(() => props.isOpen, (val) => {
    if (val) activeTab.value = 'home';
});

watch(activeTab, (newTab) => {
    if (newTab === 'chat') {
        fetchChatHistory();
    }
});

// Данные FAQ
const searchTerm = ref('');
const expandedArticleId = ref(null);
const articles = ref([
  { id: 1, title: 'Количество посещений: как это работает?', emoji: '🤔', answer: 'В едином абонементе 1FIT нет лимита на общее количество посещений в месяц...' },
  { id: 2, title: 'Статусы посещаемости', emoji: '🤩', answer: 'Зеленый: Посещение подтверждено.\nЖелтый: Ожидает.\nКрасный: Пропуск.' },
  { id: 3, title: 'Правила посещения залов', emoji: 'ℹ️', answer: '1. Сканируйте QR.\n2. Сменная обувь обязательна.' },
  { id: 4, title: 'Как отменить подписку?', emoji: '❓', answer: 'В настройках профиля "Мой абонемент" за 24 часа до списания.' },
  { id: 5, title: 'Заморозка абонемента', emoji: '📅', answer: 'До 10 дней бесплатно для годовых карт.' },
]);
const filteredArticles = ref([...articles.value]);

const filterArticles = () => {
  if (!searchTerm.value) { filteredArticles.value = [...articles.value]; return; }
  filteredArticles.value = articles.value.filter(a => a.title.toLowerCase().includes(searchTerm.value.toLowerCase()));
};
const toggleArticle = (id) => expandedArticleId.value = expandedArticleId.value === id ? null : id;
const closeModal = () => emit('close');
const goToChat = () => activeTab.value = 'chat';
</script>

<style scoped>
.slide-fade-enter-active { transition: all 0.3s ease-out; }
.slide-fade-leave-active { transition: all 0.2s cubic-bezier(1, 0.5, 0.8, 1); }
.slide-fade-enter-from, .slide-fade-leave-to { transform: translateY(-10px); opacity: 0; max-height: 0; }
.slide-fade-enter-to, .slide-fade-leave-from { max-height: 500px; opacity: 1; }

.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background-color: rgba(156, 163, 175, 0.5); border-radius: 20px; }
</style>