<template>
    <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-6">

        <div class="flex items-center mb-4">
            <div class="w-10 h-10 rounded-full bg-gray-200 overflow-hidden mr-3 border border-gray-200 flex-shrink-0">
                <img :src="getImgUrl(post.user_avatar)" class="w-full h-full object-cover">
            </div>
            <div>
                <h4 class="font-bold text-gray-900 text-sm">{{ post.username }}</h4>
                <p class="text-xs text-gray-400">{{ formatPostDate(post.created_at) }}</p>
            </div>
        </div>

        <div class="mb-4">
            <p class="text-gray-800 text-sm leading-relaxed whitespace-pre-line break-words break-all">
                <span v-if="!isExpanded && post.content.length > 150">
                    {{ post.content.substring(0, 150) }}...
                </span>
                <span v-else>
                    {{ post.content }}
                </span>
            </p>
            <button v-if="post.content.length > 150" @click="isExpanded = !isExpanded"
                class="text-indigo-600 text-sm font-bold mt-1 hover:underline focus:outline-none">
                {{ isExpanded ? 'Свернуть' : 'Читать далее' }}
            </button>
        </div>

        <div v-if="post.image_url" class="mb-4 rounded-2xl overflow-hidden max-h-[500px] border border-gray-100">
            <img :src="getImgUrl(post.image_url)" class="w-full h-full object-cover">
        </div>

        <div v-if="post.gym_name" @click="$router.push('/gyms')"
            class="flex items-center bg-indigo-50 p-3 rounded-xl mb-4 border border-indigo-100 cursor-pointer hover:bg-indigo-100 transition group">
            <div class="w-10 h-10 rounded-lg bg-gray-200 overflow-hidden mr-3 flex-shrink-0">
                <img :src="getImgUrl(post.gym_image)" class="w-full h-full object-cover">
            </div>
            <div>
                <p class="text-xs text-indigo-500 font-bold uppercase tracking-wider mb-0.5">Тренировка в</p>
                <h5 class="font-bold text-sm text-gray-900 leading-tight group-hover:text-indigo-700 transition">{{
                    post.gym_name }}</h5>
            </div>
            <div class="ml-auto">
                <span class="bg-white text-orange-500 text-xs font-bold px-2 py-1 rounded-md shadow-sm">★ {{
                    post.gym_rating }}</span>
            </div>
        </div>

        <div class="flex items-center justify-between text-gray-500 text-sm border-t border-gray-100 pt-4">
            <div class="flex items-center gap-6">
                <button @click="handleLikeClick" class="flex items-center gap-1 transition group focus:outline-none"
                    :class="post.is_liked ? 'text-red-500' : 'hover:text-gray-700'">
                    <svg class="w-6 h-6 group-active:scale-125 transition-transform"
                        :fill="post.is_liked ? 'currentColor' : 'none'" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z">
                        </path>
                    </svg>
                    <span class="font-medium">{{ post.likes_count }}</span>
                </button>

                <button @click="toggleComments"
                    class="flex items-center gap-1 hover:text-indigo-600 transition focus:outline-none">
                    <img src="/comment.svg" class="h-[22px] w-[20px]"></img>
                    <span class="font-medium">{{ localCommentsCount }}</span>
                </button>
            </div>

            <div class="flex items-center gap-1 text-xs opacity-70">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z">
                    </path>
                </svg>
                <span>{{ localViews }}</span>
            </div>
        </div>

        <div v-if="showComments"
            class="mt-4 pt-4 border-t border-gray-100 bg-gray-50 -mx-6 -mb-6 px-6 pb-6 rounded-b-3xl">

            <div v-if="comments.length > 0" class="space-y-4 mb-4 max-h-96 overflow-y-auto custom-scrollbar pr-2">

                <div v-for="comment in threadedComments" :key="comment.id">

                    <div class="flex gap-3 items-start"
                        :class="{ 'ml-10 border-l-2 border-indigo-100 pl-3': comment.parent_id }">
                        <div
                            class="w-8 h-8 rounded-full bg-gray-200 overflow-hidden flex-shrink-0 border border-white shadow-sm">
                            <img :src="getImgUrl(comment.avatar_url)" class="w-full h-full object-cover">
                        </div>

                        <div class="flex-grow">
                            <div class="flex items-baseline gap-2 mb-0.5">
                                <span class="font-bold text-gray-900 text-sm">{{ comment.username }}</span>
                                <span class="text-xs text-gray-400">{{ formatCommentDate(comment.created_at) }}</span>
                            </div>
                            <p class="text-gray-700 text-sm break-words break-all leading-snug mb-1">
                                
                                {{ comment.content }}
                            </p>

                            <div class="flex items-center gap-4 text-xs text-gray-500">
                                <button @click="likeComment(comment)"
                                    class="flex items-center gap-1 hover:text-red-500 transition"
                                    :class="{ 'text-red-500': comment.is_liked }">
                                    <svg class="w-3.5 h-3.5" :fill="comment.is_liked ? 'currentColor' : 'none'"
                                        stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z">
                                        </path>
                                    </svg>
                                    <span v-if="comment.likes_count > 0">{{ comment.likes_count }}</span>
                                    <span v-else>Нравится</span>
                                </button>
                                <button @click="startReply(comment)"
                                    class="hover:text-indigo-600 font-medium">Ответить</button>
                            </div>
                        </div>
                    </div>

                    <div v-if="replyToId === comment.id" class="ml-10 mt-2 flex gap-2 animate-fade-in">
                        <input v-model="replyText" @keyup.enter="sendReply(comment.id)" ref="replyInputRef"
                            :placeholder="`Ответ ${comment.username}...`"
                            class="flex-grow px-3 py-2 rounded-xl border border-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white">
                        <button @click="sendReply(comment.id)"
                            class="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 flex-shrink-0">
                            <svg class="w-3 h-3 transform rotate-90" fill="none" stroke="currentColor"
                                viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                            </svg>
                        </button>
                        <button @click="replyToId = null" class="text-gray-400 hover:text-gray-600 p-1">✕</button>
                    </div>

                </div>
            </div>
            <div v-else class="text-center text-gray-400 text-xs mb-4 py-2">Нет комментариев. Будьте первым!</div>

            <div class="flex gap-2 items-end border-t border-gray-100 pt-3">
                <textarea v-model="newComment" @keydown.enter.prevent="sendComment" rows="1"
                    placeholder="Напишите комментарий..."
                    class="flex-grow px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none h-[46px]"></textarea>
                <button @click="sendComment" :disabled="!newComment.trim()"
                    class="bg-indigo-600 text-white w-[46px] h-[46px] rounded-2xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center shadow-md flex-shrink-0">
                    <svg class="w-5 h-5 transform rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                    </svg>
                </button>
            </div>
        </div>

    </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue';
import { authStore } from '../stores/auth';

const props = defineProps({ post: Object });
const emit = defineEmits(['toggle-like', 'notify']);

const isExpanded = ref(false);
const showComments = ref(false);
const comments = ref([]);
const newComment = ref('');
const localCommentsCount = ref(props.post.comments_count);
const localViews = ref(props.post.views);

const replyToId = ref(null);
const replyText = ref('');
const replyInputRef = ref(null);

const getImgUrl = (path) => {
    if (!path) return '/default_avatar.jpg';
    return path.startsWith('http') ? path : `http://localhost:3000${path}`;
};

// дата поста (+2 часа)
const formatPostDate = (dateString) => {
    const date = new Date(dateString);
    date.setHours(date.getHours() + 2);
    return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
};

// дата комментария (+2 часа + сегодня/вчера)
const formatCommentDate = (dateString) => {
    const date = new Date(dateString);
    date.setHours(date.getHours() + 2);

    const now = new Date();
    const diffMs = now - date;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    const time = date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    const dayMonth = date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });

    if (diffDays === 0) return `сегодня в ${time}`;
    if (diffDays === 1) return `вчера в ${time}`;
    return `${dayMonth} в ${time}`;
};

// группировка комментариев (Родитель -> Дети)
const threadedComments = computed(() => {
    const result = [];
    const rootComments = comments.value.filter(c => !c.parent_id);

    rootComments.forEach(root => {
        result.push(root);
        const replies = comments.value.filter(c => c.parent_id === root.id);
        replies.forEach(reply => {
            reply.reply_to_user = root.username;
            result.push(reply);
        });
    });
    return result;
});

onMounted(() => {
    const userId = authStore.state.user?.id || 'guest';
    const storageKey = `viewed_posts_${userId}`;
    const viewedPosts = JSON.parse(sessionStorage.getItem(storageKey) || '[]');

    if (!viewedPosts.includes(props.post.id)) {
        fetch(`http://localhost:3000/api/posts/${props.post.id}/view`, { method: 'POST' });
        viewedPosts.push(props.post.id);
        sessionStorage.setItem(storageKey, JSON.stringify(viewedPosts));
        localViews.value++;
    }
});

const toggleComments = async () => {
    showComments.value = !showComments.value;
    if (showComments.value && comments.value.length === 0) {
        try {
            const userId = authStore.state.user?.id || 0;
            const res = await fetch(`http://localhost:3000/api/posts/${props.post.id}/comments?userId=${userId}`);
            if (res.ok) comments.value = await res.json();
        } catch (e) { console.error(e); }
    }
};

const sendComment = async () => {
    if (!authStore.state.token) { emit('notify', 'error', 'Войдите, чтобы комментировать'); return; }
    if (!newComment.value.trim()) return;

    try {
        const res = await fetch(`http://localhost:3000/api/posts/${props.post.id}/comments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${authStore.state.token}` },
            body: JSON.stringify({ content: newComment.value })
        });
        if (res.ok) {
            const addedComment = await res.json();
            comments.value.push(addedComment);
            newComment.value = '';
            localCommentsCount.value++;
        }
    } catch (e) { emit('notify', 'error', 'Ошибка отправки'); }
};

// начать ответ
const startReply = (comment) => {
    if (!authStore.state.token) { emit('notify', 'error', 'Войдите, чтобы ответить'); return; }

    // если коммент вложенный, отвечаем его родителю
    const targetId = comment.parent_id || comment.id;

    replyToId.value = comment.id;
    replyText.value = `${comment.username}, `;

    nextTick(() => {
        if (Array.isArray(replyInputRef.value)) {
            const input = replyInputRef.value.find(i => i);
            if (input) input.focus();
        }
    });
};

// отправить ответ
const sendReply = async (clickedCommentId) => {
    if (!replyText.value.trim()) return;

    // находим сам объект коммента, чтобы узнать реального родителя
    const targetComment = comments.value.find(c => c.id === clickedCommentId);
    const realParentId = targetComment.parent_id || targetComment.id;

    try {
        const res = await fetch(`http://localhost:3000/api/posts/${props.post.id}/comments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${authStore.state.token}` },
            body: JSON.stringify({ content: replyText.value, parentId: realParentId })
        });

        if (res.ok) {
            const addedComment = await res.json();
            comments.value.push(addedComment);
            replyToId.value = null;
            replyText.value = '';
            localCommentsCount.value++;
        }
    } catch (e) { emit('notify', 'error', 'Ошибка отправки'); }
};

const likeComment = async (comment) => {
    if (!authStore.state.token) { emit('notify', 'error', 'Войдите, чтобы оценить'); return; }

    const wasLiked = comment.is_liked;
    comment.is_liked = !wasLiked;
    comment.likes_count += wasLiked ? -1 : 1;

    try {
        await fetch(`http://localhost:3000/api/comments/${comment.id}/like`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${authStore.state.token}` }
        });
    } catch (e) {
        comment.is_liked = wasLiked;
        comment.likes_count += wasLiked ? 1 : -1;
    }
};

const handleLikeClick = () => {
    if (!authStore.state.token) { emit('notify', 'error', 'Войдите, чтобы оценить запись'); return; }
    emit('toggle-like', props.post);
};
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
    width: 4px;
}

.custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
    background-color: #e5e7eb;
    border-radius: 10px;
}

.animate-fade-in {
    animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(-5px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>