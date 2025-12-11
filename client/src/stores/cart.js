import { reactive, computed, watch } from 'vue';

// пытаемся загрузить из localStorage при старте
const savedItems = localStorage.getItem('cartItems');

const state = reactive({
    items: savedItems ? JSON.parse(savedItems) : [], // если есть сохраненное - берем, иначе пустой массив
    isOpen: false,
});

// геттеры
const itemCount = computed(() => state.items.length);

const totalPrice = computed(() => {
    return state.items.reduce((total, item) => total + Number(item.price), 0);
});

// сохраняем в localStorage при любом изменении
watch(
    () => state.items,
    (newItems) => {
        localStorage.setItem('cartItems', JSON.stringify(newItems));
    },
    { deep: true }
);

const toggleCart = () => {
    state.isOpen = !state.isOpen;
};

const addToCart = (product) => {
    // если товар уже есть — открываем корзину
    const exists = state.items.find(item => item.id === product.id);
    
    if (exists) {
        state.isOpen = true;
        return;
    } 

    // если в корзине уже есть другой товар — заменяем его
    if (state.items.length > 0) {
        state.items = [product];
    } else {
        state.items.push(product);
    }
    state.isOpen = true;
};

const removeFromCart = (productId) => {
    state.items = state.items.filter(item => item.id !== productId);
};

const clearCart = () => {
    state.items = [];
};

export const cartStore = {
    state,
    itemCount,
    totalPrice,
    toggleCart,
    addToCart,
    removeFromCart,
    clearCart
};