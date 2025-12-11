<template>
  <div>
    <div v-if="cartStore.state.isOpen" 
         @click="handleClose"
         class="fixed inset-0 bg-black bg-opacity-50 z-[60] transition-opacity duration-300 cursor-pointer">
    </div>

    <div class="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] transform transition-transform duration-300 ease-in-out flex flex-col"
         :class="cartStore.state.isOpen ? 'translate-x-0' : 'translate-x-full'">
      
      <div class="p-5 border-b flex justify-between items-center bg-gray-50 flex-shrink-0">
        <div class="flex items-center gap-2">
            <button v-if="step === 'checkout' && !success" @click="step = 'cart'" class="text-gray-500 hover:text-indigo-600 transition">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
            </button>
            <h2 class="text-xl font-bold text-gray-800">
                 {{ headerTitle }}
            </h2>
        </div>
        <button @click="handleClose" class="text-gray-400 hover:text-red-500 transition p-1">
           <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>

      <div v-if="step === 'cart'" class="flex-grow flex flex-col overflow-hidden">
          <div class="flex-grow overflow-y-auto p-5 custom-scrollbar">
             <div v-if="cartStore.state.items.length === 0" class="flex flex-col items-center justify-center h-full text-gray-400">
                 <svg class="w-16 h-16 mb-4 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                 <p class="text-lg">Корзина пуста</p>
                 <button @click="handleClose" class="mt-4 text-indigo-600 font-bold hover:underline">Перейти к покупкам</button>
             </div>

             <div v-else class="space-y-4">
                 <div v-for="item in cartStore.state.items" :key="item.id" class="flex gap-4 border p-3 rounded-2xl bg-white shadow-sm">
                     <div class="w-20 h-20 bg-cover bg-center rounded-xl flex-shrink-0" :style="{backgroundImage: `url(${item.image_url})`}"></div>
                     <div class="flex-grow">
                         <h4 class="font-bold text-gray-800 leading-tight">{{ item.title }}</h4>
                         <p class="text-xs text-gray-500 mt-1">{{ item.period_months }} мес.</p>
                         <p class="text-indigo-600 font-extrabold mt-1">{{ Number(item.price).toLocaleString() }} ₸</p>
                     </div>
                     <button @click="cartStore.removeFromCart(item.id)" class="ml-auto self-start text-gray-300 hover:text-red-500 p-1 transition">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                     </button>
                 </div>
             </div>
          </div>

          <div class="p-6 border-t bg-gray-50 flex-shrink-0">
             <div class="flex justify-between font-bold text-lg mb-4 text-gray-800">
                 <span>Итого:</span>
                 <span>{{ cartStore.totalPrice.value.toLocaleString() }} ₸</span>
             </div>

             <div v-if="loginError" class="mb-3 text-red-700 bg-red-100 border border-red-200 p-3 rounded-xl text-sm animate-pulse">
                 Для покупки необходимо <router-link to="/login" @click="handleClose" class="underline font-bold">войти</router-link>.
             </div>

             <div v-if="subscriptionError" class="mb-3 text-yellow-800 bg-yellow-100 border border-yellow-200 p-3 rounded-xl text-sm">
                 У вас уже есть активная подписка.
             </div>

             <button @click="goToCheckout" 
                     :disabled="cartStore.state.items.length === 0 || checkingUser"
                     class="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 shadow-lg hover:shadow-xl transition transform active:scale-[0.98] disabled:bg-gray-400 disabled:cursor-not-allowed disabled:shadow-none flex justify-center">
                 <span v-if="checkingUser" class="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-2"></span>
                 {{ checkingUser ? 'Проверка...' : 'Оформить заказ' }}
             </button>
          </div>
      </div>

      <div v-else-if="step === 'checkout'" class="flex-grow flex flex-col overflow-y-auto p-6 custom-scrollbar">
          
          <div v-if="success" class="flex flex-col items-center justify-center h-full text-center">
              <div class="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <svg class="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h3 class="text-2xl font-bold mb-2 text-gray-800">Оплата прошла!</h3>
              <p class="text-gray-500 mb-8">Подписка успешно активирована.</p>
              <button @click="handleClose" class="w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-black transition">Закрыть</button>
          </div>

          <form v-else @submit.prevent="handlePayment" class="space-y-5">
              <div class="bg-indigo-50 p-5 rounded-2xl border border-indigo-100 text-center">
                  <p class="text-sm text-gray-500 mb-1">Сумма к оплате</p>
                  <span class="text-3xl font-extrabold text-indigo-600">{{ cartStore.totalPrice.value.toLocaleString() }} ₸</span>
              </div>
              
              <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Номер карты</label>
                  <div class="relative">
                      <input type="text" 
                             v-model="form.cardNumber"
                             @input="formatCardNumber"
                             placeholder="0000 0000 0000 0000" 
                             required 
                             class="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none pl-12 transition font-mono" 
                             maxlength="19">
                      <svg class="w-6 h-6 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
                  </div>
              </div>

              <div class="grid grid-cols-2 gap-4">
                  <div>
                      <label class="block text-sm font-medium text-gray-700 mb-1">Срок (MM/YY)</label>
                      <input type="text" 
                             v-model="form.expiry"
                             @input="formatExpiry"
                             placeholder="MM/YY" 
                             required 
                             class="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition text-center font-mono" 
                             maxlength="5">
                  </div>
                  <div>
                      <label class="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                      <input type="password" 
                             v-model="form.cvv"
                             @input="formatCVV"
                             placeholder="123" 
                             required 
                             class="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition text-center font-mono" 
                             maxlength="3">
                  </div>
              </div>

              <button type="submit" :disabled="processing" class="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 shadow-md hover:shadow-lg transition transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-wait mt-6 flex justify-center items-center">
                  <svg v-if="processing" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  {{ processing ? 'Обработка...' : 'Оплатить' }}
              </button>
              
              <p class="text-xs text-center text-gray-400 mt-2">Безопасный платеж через Stripe (Demo)</p>
          </form>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed, reactive } from 'vue';
import { cartStore } from '../stores/cart';
import { authStore } from '../stores/auth';

const step = ref('cart'); 
const loginError = ref(false);
const subscriptionError = ref(false);
const processing = ref(false);
const checkingUser = ref(false); 
const success = ref(false);

const form = reactive({
    cardNumber: '',
    expiry: '',
    cvv: ''
});

const headerTitle = computed(() => {
    if (success.value) return 'Готово';
    return step.value === 'cart' ? 'Ваша корзина' : 'Оплата заказа';
});

const formatCardNumber = (e) => {
    let val = e.target.value.replace(/\D/g, '');
    val = val.replace(/(.{4})/g, '$1 ').trim();
    form.cardNumber = val.substring(0, 19);
};

const formatExpiry = (e) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length >= 2) {
        let month = parseInt(val.substring(0, 2));
        if (month > 12) month = 12;
        if (month === 0) month = 1;
        let monthStr = month.toString().padStart(2, '0');
        if (val.length === 2 && parseInt(val) > 12) val = '12';
        
        if (val.length > 2) {
            val = val.substring(0, 2) + '/' + val.substring(2, 4);
        }
    }
    form.expiry = val;
};

const formatCVV = (e) => {
    form.cvv = e.target.value.replace(/\D/g, '').substring(0, 3);
};

const handleClose = () => {
    if (cartStore.state.isOpen) {
        cartStore.toggleCart();
    }
};

const goToCheckout = async () => {
    // проверка на вход
    if (!authStore.state.token) {
        loginError.value = true;
        setTimeout(() => loginError.value = false, 3000);
        return;
    }

    // обнова данных пол-ля
    checkingUser.value = true;
    await authStore.refreshUser(); // Получаем свежую инфу (удалил админ подписку или нет)
    checkingUser.value = false;

    // проверяем подписку
    const user = authStore.state.user;
    if (user && user.subscription_expires_at && new Date(user.subscription_expires_at) > new Date()) {
        subscriptionError.value = true;
        setTimeout(() => subscriptionError.value = false, 4000);
        return;
    }

    // если все ок — пускаем дальше
    step.value = 'checkout';
};
// ------------------------------------

const handlePayment = async () => {
    if (form.cardNumber.length < 19) { alert('Некорректный номер карты'); return; }
    if (form.expiry.length < 5) { alert('Некорректный срок (MM/YY)'); return; }
    if (form.cvv.length < 3) { alert('Некорректный CVV'); return; }

    processing.value = true;
    try {
        await new Promise(r => setTimeout(r, 1500)); 
        
        const item = cartStore.state.items[0];
        if (!item) return;

        const ok = await authStore.buySubscription(item.id, item.period_months || 1);
        if (ok) {
            success.value = true;
            cartStore.clearCart();
            form.cardNumber = ''; form.expiry = ''; form.cvv = '';
            await authStore.refreshUser();
        } else {
            alert('Ошибка оплаты: ' + (authStore.state.error || 'Неизвестная ошибка'));
        }
    } catch (e) {
        console.error(e);
        alert('Сбой системы');
    } finally {
        processing.value = false;
    }
};

watch(() => cartStore.state.isOpen, (isOpen) => {
    if (!isOpen) {
        setTimeout(() => {
            step.value = 'cart';
            loginError.value = false;
            subscriptionError.value = false;
            success.value = false;
            processing.value = false;
            checkingUser.value = false;
            form.cardNumber = ''; form.expiry = ''; form.cvv = '';
        }, 300);
    }
});
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background-color: #d1d5db; border-radius: 20px; }
</style>