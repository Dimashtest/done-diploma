<template>
    <div class="flex w-full h-full mt-14">

        <div class="w-[350px] p-4 bg-white flex-shrink-0 border-r border-gray-200 overflow-y-auto h-full custom-scrollbar">
            
            <h2 class="text-xl font-bold mb-4 text-gray-800">Все залы и студии</h2>

            <input type="text" placeholder="Поиск (Название, Тип)" v-model="searchText"
                   class="w-full p-3 border border-gray-300 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50">
            
            <h3 class="text-xs font-bold uppercase text-gray-400 mb-2">Фильтр по занятиям</h3>
            <div class="flex flex-wrap gap-2 mb-6">
                <button @click="filterDiscipline = ''"
                        :class="{'bg-indigo-600 text-white': !filterDiscipline, 'bg-gray-100 text-gray-600 hover:bg-gray-200': filterDiscipline}"
                        class="px-3 py-1 text-sm rounded-full transition-colors font-medium">
                    Все
                </button>
                <button v-for="discipline in uniqueDisciplines" :key="discipline"
                        @click="filterDiscipline = discipline"
                        :class="{'bg-indigo-600 text-white': filterDiscipline === discipline, 'bg-gray-100 text-gray-600 hover:bg-gray-200': filterDiscipline !== discipline}"
                        class="px-3 py-1 text-sm rounded-full transition-colors font-medium">
                    {{ discipline }}
                </button>
            </div>

            <div class="space-y-4 pb-20">
                <div v-if="isLoading" class="flex justify-center py-10">
                    <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                </div>

                <div v-else-if="filteredGyms.length === 0" class="text-center text-gray-500 py-10">
                    Залов не найдено 😔
                </div>
                
                <div v-for="gym in filteredGyms" :key="gym.id"
                     @click="openGymModal(gym)"
                     :class="{'ring-2 ring-indigo-500 bg-indigo-50': selectedGym && selectedGym.id === gym.id}"
                     class="p-4 border border-gray-100 rounded-2xl hover:shadow-lg cursor-pointer transition-all duration-200 bg-white group">
                    
                    <div class="flex gap-3">
                        <div class="w-16 h-16 rounded-lg bg-gray-200 bg-cover bg-center flex-shrink-0 border border-gray-100"
                             :style="{ backgroundImage: `url(${getImgUrl(gym.image)})` }"></div>
                        
                        <div>
                            <h4 class="font-bold text-gray-800 leading-tight group-hover:text-indigo-600 transition-colors">{{ gym.name }}</h4>
                            <p class="text-xs text-gray-500 mt-1">{{ gym.type }}</p>
                            <div class=" items-center text-sm text-gray-600 mt-1 bg-yellow-50 inline-flex px-2 py-0.5 rounded-md"> 
                                <span class="text-yellow-500 mr-1">★</span>
                                <span class="font-bold">{{ gym.rating }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="flex-1 bg-gray-200 h-full relative z-0"> 
            <LMap ref="map" :zoom="mapZoom" :center="mapCenter" style="width: 100%; height: 100%"
                      :use-global-leaflet="false">
                
                <LTileLayer 
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; OpenStreetMap' 
                />

                <LMarker v-for="gym in filteredGyms" :key="gym.id" 
                              :lat-lng="[gym.coordinates.lat, gym.coordinates.lng]"
                              :icon="getMarkerIcon(gym.id)"
                              @click="openGymModal(gym)">
                </LMarker>

            </LMap>
        </div>
    </div>

    <GymDetailDrawer :gym="selectedGym" :isOpen="isModalOpen" @close="isModalOpen = false" />
</template>

<script setup>
import GymDetailDrawer from './GymDetailDrawer.vue'; 
import { LMap, LTileLayer, LMarker } from "@vue-leaflet/vue-leaflet";
import "leaflet/dist/leaflet.css";
import { ref, computed, onMounted } from 'vue';
import L from 'leaflet';
import { useRoute } from 'vue-router'

const isModalOpen = ref(false);
const selectedGym = ref(null); 
const gymList = ref([]);
const isLoading = ref(true);
const searchText = ref('');
const route = useRoute();
const filterDiscipline = ref(route.query.discipline || '');


const mapCenter = [43.235, 76.92]; // Алматы
const mapZoom = 12;

// картинки
const getImgUrl = (path) => {
    if (!path) return '/default_gym.jpg'; // если картинки нет
    if (path.startsWith('http')) return path; // если путь уже полный
    return `http://localhost:3000${path}`;   // добавляем адрес сервера
};

const fetchGyms = async () => {
    try {
        isLoading.value = true;
        const response = await fetch('http://localhost:3000/api/gyms');
        if (!response.ok) throw new Error('Ошибка сети');
        const data = await response.json();
        
        gymList.value = data; 

        const gymIdFromUrl = route.query.gymId;
        if (gymIdFromUrl) {
            // Ищем зал по ID (приводим к строке/числу для верности)
            const targetGym = gymList.value.find(g => g.id == gymIdFromUrl);
            
            if (targetGym) {
                openGymModal(targetGym);
            }
        }

    } catch (e) {
        console.error("Ошибка загрузки залов:", e);
    } finally {
        isLoading.value = false;
    }
};

onMounted(() => {
    fetchGyms();
});

const openGymModal = (gym) => {
    selectedGym.value = gym; 
    isModalOpen.value = true;
};

const uniqueDisciplines = computed(() => {
    const set = new Set();
    gymList.value.forEach(gym => {
        if (gym.details?.disciplines) {
            gym.details.disciplines.forEach(d => set.add(d));
        }
    });
    return Array.from(set).sort();
});

const filteredGyms = computed(() => {
    return gymList.value.filter(gym => {
        const s = searchText.value.toLowerCase();
        const matchesSearch = !s || gym.name.toLowerCase().includes(s) || gym.type.toLowerCase().includes(s);
        const matchesDiscipline = !filterDiscipline.value || (gym.details?.disciplines?.includes(filterDiscipline.value));
        return matchesSearch && matchesDiscipline;
    });
});

// иконки
const defaultIcon = L.icon({
    iconUrl: 'https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
});
const activeIcon = L.icon({
    iconUrl: 'https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
});

const getMarkerIcon = (gymId) => {
    return selectedGym.value && selectedGym.value.id === gymId ? activeIcon : defaultIcon;
};

if (L && L.Icon && L.Icon.Default) L.Marker.prototype.options.icon = defaultIcon;
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 5px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background-color: #cbd5e1; border-radius: 10px; }
</style>