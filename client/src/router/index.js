import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import CommunityGuidelines from '../views/CommunityGuidelines.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import PricingView from '../views/PricingView.vue'
import CorporateView from '../views/CorporateView.vue'
import FaqView from '../views/FaqView.vue'
import PartnersView from '../views/PartnersView.vue'
import GymsView from '../views/GymsView.vue'
import ForgotPassword from '../views/ForgotPassword.vue'
import ProfileView from '../views/ProfileView.vue';
import ResetPasswordView from '../views/ResetPasswordView.vue';
import AdminView from '../views/AdminView.vue';
import PostsView from '../views/PostsView.vue'

const requireAdmin = (to, from, next) => {
  // достаем пользователя из браузера
  const userStr = localStorage.getItem('user');
  
  if (userStr) {
    try {
      const user = JSON.parse(userStr);
      // проверяем роль
      if (user.role === 'admin') {
        next(); // пропускаем
        return;
      }
    } catch (e) {
      console.error('Ошибка чтения пользователя', e);
    }
  }
  
  // если не админ — редирект на главную
  next('/'); 
};
// ===================================

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomeView
    },
    {
      path: '/community-guidelines',
      name: 'CommunityGuidelines',
      component: CommunityGuidelines
    },
    {
      path: '/login',
      name: 'Login',
      component: Login
    },
    {
      path: '/register',
      name: 'Register',
      component: Register
    },
    {
      path: '/prices',
      name: 'Pricing',
      component: PricingView
    },
    {
      path: '/company',
      name: 'Corporate',
      component: CorporateView
    },
    {
      path: '/faq',
      name: 'Faq',
      component: FaqView
    },
    {
      path: '/partners',
      name: 'Partners',
      component: PartnersView
    },
    {
      path: '/gyms',
      name: 'Gyms',
      component: GymsView
    },
    {
      path: '/forgot-password',
      name: 'ForgotPassword',
      component: ForgotPassword
    },
    {
      path: '/profile',
      name: 'profile',
      component: ProfileView,
      // простая проверка на авторизацию (любой юзер)
      beforeEnter: (to, from, next) => {
        if (localStorage.getItem('token')) next();
        else next('/login');
      }
    },
    {
      path: '/reset-password',
      name: 'ResetPassword',
      component: ResetPasswordView
    },
    { 
      path: '/admin', 
      name: 'admin', 
      component: AdminView, 
      beforeEnter: requireAdmin
    },
    {
      path: '/posts',
      name: 'posts',
      component: PostsView
    }
  ],

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

export default router