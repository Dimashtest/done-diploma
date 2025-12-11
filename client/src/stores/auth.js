import { reactive, readonly, computed } from 'vue';

const API_BASE_URL = 'http://localhost:3000/api';

const state = reactive({
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('token') || null,
    loading: false,
    error: null,
});

const isLoggedIn = computed(() => !!state.token);

const _setAuth = (data) => {
    state.token = data.token;
    state.user = data.user;
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    state.error = null;
};

const _handleError = (message) => {
    state.error = message;
    console.error('Auth Error:', message);
};

const register = async (username, email, password) => {
    state.loading = true;
    try {
        const response = await fetch(`${API_BASE_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });
        const data = await response.json();
        if (!response.ok) { _handleError(data.message); return false; }
        return true;
    } catch (err) { _handleError('Ошибка сети'); return false; } 
    finally { state.loading = false; }
};

const login = async (email, password) => {
    state.loading = true;
    try {
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await response.json();
        if (!response.ok) { _handleError(data.message); return false; }
        _setAuth(data);
        return true;
    } catch (err) { _handleError('Ошибка сети'); return false; } 
    finally { state.loading = false; }
};

const logout = () => {
    state.token = null;
    state.user = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
};

const updateProfile = async (fullName, phone) => {
    state.loading = true;
    try {
        const response = await fetch(`${API_BASE_URL}/user/profile`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${state.token}`
            },
            body: JSON.stringify({ full_name: fullName, phone })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        state.user = data.user;
        localStorage.setItem('user', JSON.stringify(data.user));
        return true;
    } catch (e) { _handleError(e.message); return false; } 
    finally { state.loading = false; }
};

const changePassword = async (oldPassword, newPassword) => {
    state.loading = true; state.error = null;
    try {
        const response = await fetch(`${API_BASE_URL}/user/password`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${state.token}`
            },
            body: JSON.stringify({ oldPassword, newPassword })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        return true;
    } catch (e) { _handleError(e.message); return false; } 
    finally { state.loading = false; }
};

const buySubscription = async (planId, months) => {
    state.loading = true;
    try {
        const response = await fetch(`${API_BASE_URL}/user/subscribe`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${state.token}`
            },
            body: JSON.stringify({ planId, months })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        state.user = data.user;
        localStorage.setItem('user', JSON.stringify(data.user));
        return true;
    } catch (e) { _handleError(e.message); return false; } 
    finally { state.loading = false; }
};

const uploadAvatar = async (file) => {
    state.loading = true;
    try {
        const formData = new FormData();
        formData.append('avatar', file);

        const response = await fetch(`${API_BASE_URL}/user/avatar`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${state.token}` },
            body: formData
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        
        state.user = data.user;
        localStorage.setItem('user', JSON.stringify(data.user));
        return true;
    } catch (e) { _handleError(e.message); return false; } 
    finally { state.loading = false; }
};

const requestPasswordReset = async (email) => {
    state.loading = true;
    state.error = null;
    try {
        const response = await fetch(`${API_BASE_URL}/forgot-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        return true;
    } catch (e) { _handleError(e.message); return false; } 
    finally { state.loading = false; }
};

const resetPasswordConfirm = async (token, newPassword) => {
    state.loading = true;
    state.error = null;
    try {
        const response = await fetch(`${API_BASE_URL}/reset-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token, newPassword })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        return true;
    } catch (e) { _handleError(e.message); return false; } 
    finally { state.loading = false; }
};

const refreshUser = async () => {
    if (!state.token) return false; // если не залогинен, нечего обновлять
    try {
        const response = await fetch(`${API_BASE_URL}/users/me`, {
            headers: { 'Authorization': `Bearer ${state.token}` }
        });
        const data = await response.json();
        
        if (response.ok && data.user) {
            state.user = data.user;
            localStorage.setItem('user', JSON.stringify(data.user)); // сохраняем свежие данные
            return true;
        }
    } catch (e) {
        console.error('Ошибка обновления профиля', e);
    }
    return false;
};

export const authStore = {
    state: readonly(state),
    register, login, logout,
    updateProfile, changePassword, buySubscription, uploadAvatar,
    requestPasswordReset, resetPasswordConfirm,
    refreshUser
};