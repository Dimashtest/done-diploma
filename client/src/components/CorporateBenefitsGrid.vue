<template>
  <div>
    
    <section class="w-full bg-white py-10">
      <div class="max-w-screen-xl mx-auto px-4 lg:px-8">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div class="bg-gray-50 p-8 rounded-[32px] flex flex-col justify-between h-[280px] transition hover:shadow-lg">
            <div>
                <p class="text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">5</p>
                <p class="text-gray-600 text-lg font-medium leading-snug">лет работаем <br> в сфере фитнеса</p>
            </div>
            <img src="/trophy.svg" alt="Трофей" class="w-14 h-14 self-start mt-auto"> 
          </div>

          <div class="bg-gray-50 p-8 rounded-[32px] flex flex-col justify-between h-[280px] transition hover:shadow-lg">
            <div>
                <p class="text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">+1 млн</p>
                <p class="text-gray-600 text-lg font-medium leading-snug">регистраций <br> в приложении</p>
            </div>
            <div class="flex space-x-3 mt-auto"> 
                <img src="/app-store2.svg" alt="App Store" class="h-10 w-auto">
                <img src="/google-play2.svg" alt="Google Play" class="h-10 w-auto">
            </div>
          </div>

          <div class="bg-gray-50 p-8 rounded-[32px] flex flex-col justify-between h-[280px] transition hover:shadow-lg">
            <div>
                <p class="text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">6</p>
                <p class="text-gray-600 text-lg font-medium leading-snug">стран и 28 городов <br> по всему миру</p>
            </div>
            <img src="/world.svg" alt="Планета" class="w-14 h-14 self-start mt-auto"> 
          </div>

          <div class="bg-gray-50 p-8 rounded-[32px] flex flex-col justify-between h-[280px] transition hover:shadow-lg">
            <div>
                <p class="text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">2449</p>
                <p class="text-gray-600 text-lg font-medium leading-snug">партнеров <br> во всех странах</p>
            </div>
            <img src="/stars.svg" alt="Партнеры" class="w-14 h-14 self-start mt-auto"> 
          </div>
          
        </div>
      </div>
    </section>
    
    <section class="max-w-[1400px] mx-auto px-4 mb-20">
      
      <div class="bg-gradient-to-r from-[#3b82f6] to-[#2563eb] rounded-[40px] py-12 px-6 md:px-12 shadow-2xl text-white overflow-hidden">
        
        <h3 class="text-2xl md:text-4xl font-bold text-center mb-10 max-w-3xl mx-auto leading-tight">
          Работаем как с крупными фитнес-центрами, так и с уютными йога-студиями
        </h3>
        
        <div v-if="loading" class="flex justify-center py-10">
            <div class="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent"></div>
        </div>

        <div v-else class="flex overflow-x-auto gap-5 pb-6 snap-x snap-mandatory custom-scrollbar">
          
          <div v-for="hall in halls" :key="hall.id" 
               @click="goToGymOnMap(hall.id)"
               class="bg-white rounded-2xl overflow-hidden shadow-lg group cursor-pointer 
                      hover:-translate-y-1 transition-all duration-300 
                      min-w-[280px] w-[280px] md:min-w-[320px] md:w-[320px] snap-center flex-shrink-0">
            
            <div class="h-44 overflow-hidden relative">
                <img :src="getImgUrl(hall.image)" :alt="hall.name" 
                     class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
            </div>
            
            <div class="p-5 text-gray-900 flex flex-col h-[140px]">
              <h4 class="text-lg font-bold mb-1 leading-tight line-clamp-2">
                {{ hall.name }}
              </h4>
              
              <div class="flex items-center mb-auto mt-1">
                <span class="bg-[#FDE047] text-yellow-900 text-xs font-bold px-2 py-0.5 rounded flex items-center mr-2">
                    ★ {{ hall.rating }}
                </span>
                <span class="text-xs text-gray-500 truncate max-w-[180px]">
                  {{ hall.type }}
                </span>
              </div>
              
              <p class="text-xs text-gray-400 flex items-center truncate mt-3">
                <svg class="w-3 h-3 mr-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0L6.343 16.657a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                Алматы </p>
            </div>
          </div>
          
        </div>
        
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const halls = ref([]);
const loading = ref(true);

// получаем URL картинки
const getImgUrl = (path) => {
    if (!path) return '/default_gym.jpg';
    if (path.startsWith('http')) return path;
    return `http://localhost:3000${path}`;
};

// загружаем залы
const fetchHalls = async () => {
    try {
        const response = await fetch('http://localhost:3000/api/gyms');
        if (response.ok) {
            halls.value = await response.json();
        }
    } catch (e) {
        console.error('Ошибка загрузки залов:', e);
    } finally {
        loading.value = false;
    }
};

// переход на карту
const goToGymOnMap = (gymId) => {
    router.push({ path: '/gyms', query: { gymId: gymId } });
};

onMounted(() => {
    fetchHalls();
});
</script>

<style scoped>

.custom-scrollbar {
  scrollbar-width: thin; 
  scrollbar-color: rgba(255, 255, 255, 0.5) transparent; 
}

.custom-scrollbar::-webkit-scrollbar {
  height: 8px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1); 
  border-radius: 4px;
  margin: 0 20px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: rgba(255, 255, 255, 0.5); 
  border-radius: 4px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background-color: rgba(255, 255, 255, 0.8);
}
</style>