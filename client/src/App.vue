<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import Header from './components/Header.vue' 
import Footer from './components/Footer.vue'
import ChatModal from './components/ChatModal.vue'

const route = useRoute()
const isChatModalOpen = ref(false)

const openChatModal = () => {
    isChatModalOpen.value = true
}

const closeChatModal = () => {
    isChatModalOpen.value = false
}

const isGymsPage = computed(() => route.path === '/gyms') 
</script>

<template>
    <div class="font-sans antialiased text-gray-800 flex flex-col" :class="{
        'h-screen overflow-hidden': isGymsPage, 
        'min-h-screen': !isGymsPage
    }">

        <Header @open-chat="openChatModal" />

        <router-view :class="{
            'flex-grow h-full min-h-0': isGymsPage,
            'flex-grow': !isGymsPage
        }" />

        <Footer v-if="!isGymsPage" @open-chat="openChatModal" />

        <ChatModal :isOpen="isChatModalOpen" @close="closeChatModal" class="z-50" />

        <button @click.stop="openChatModal" class="fixed bottom-4 right-4 bg-indigo-600 text-white p-3 rounded-full shadow-lg 
                             hover:bg-indigo-700 transition-colors duration-300 z-50">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"></path>
            </svg>
        </button>
    </div>
</template>