<template>
    <div class="gyms-page h-full flex flex-col bg-gray-50">
    
        <main class="h-full relative min-h-0"> 
            
            <GymsMapAndList />
            
        </main>
        
    </div>
</template>

<script setup>
import GymsMapAndList from '@/components/GymsMapAndList.vue'; 
</script>