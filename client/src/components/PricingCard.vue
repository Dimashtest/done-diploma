<template>
  <div class="bg-white text-gray-900 rounded-3xl text-left overflow-hidden shadow-xl relative transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl flex flex-col h-full border border-gray-100">

    <div v-if="product.isPopular"
      class="absolute top-0 right-0 bg-green-500 text-white text-xs font-bold py-1 px-4 rounded-bl-xl z-30 shadow-md">
      <span class="inline-block transform -translate-y-[1px]">+</span> ХИТ
    </div>

    <div :style="{ backgroundImage: `url(${product.image_url})` }"
         class="h-42 md:h-52 rounded-t-3xl relative overflow-hidden bg-cover bg-center group">
         <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
         <div class="absolute bottom-4 left-6 text-white font-bold text-xl drop-shadow-md">
            {{ product.title }}
         </div>
    </div>

    <div class="p-6 flex flex-col flex-grow">
      <div class="flex items-baseline mb-1">
        <span class="text-3xl font-extrabold text-gray-900 mr-2">
            {{ formatPrice(product.price) }} ₸
        </span>
      </div>
      
      <div class="flex justify-between items-center mb-6">
          <span class="text-xs text-gray-500 font-bold bg-gray-100 px-2 py-1 rounded-lg">
             {{ formatPrice(product.monthly_price) }} ₸ / мес
          </span>
          <span class="text-sm text-gray-400 line-through">
             {{ formatPrice(product.old_price) }} ₸
          </span>
      </div>

      <ul class="space-y-3 mb-8 text-sm flex-grow">
        <li class="flex items-center text-gray-700">
          <svg class="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
          2 бесплатных гостевых визита
        </li>
        <li class="flex items-center text-gray-700">
          <svg class="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
          Доступ в 140+ залов
        </li>
         <li class="flex items-center text-gray-700">
          <svg class="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
          Безлимитное посещение
        </li>
      </ul>

      <button @click="addToCart"
              class="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl
                     hover:bg-indigo-700 hover:shadow-lg active:scale-95 transition-all duration-200 mt-auto flex items-center justify-center gap-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
        В корзину
      </button>
    </div>
  </div>
</template>

<script setup>
import { cartStore } from '../stores/cart';

// принимаем product как объект
const props = defineProps({
  product: {
    type: Object,
    required: true
  }
});

const formatPrice = (val) => {
    return Number(val).toLocaleString('ru-RU');
}

const addToCart = () => {
    cartStore.addToCart(props.product);
}
</script>