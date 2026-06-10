import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import TabsPage from '../views/tabs/TabsPage.vue'
import { useAuth } from '../composables/useAuth'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    component: () => import('../views/LoginPage.vue')
  },
  {
    path: '/register',
    component: () => import('../views/RegisterPage.vue')
  },
  {
    path: '/reset-password',
    component: () => import('../views/ResetPasswordPage.vue')
  },
  {
    path: '/tabs/',
    component: TabsPage,
    // Proteção: Só deixa entrar nas abas se estiver logado
    beforeEnter: (to, from, next) => {
      const { isAuthenticated } = useAuth();
      if (!isAuthenticated.value) {
        next('/login');
      } else {
        next();
      }
    },
    children: [
      {
        path: '',
        redirect: '/tabs/home'
      },
      {
        path: 'home',
        component: () => import('../views/tabs/HomePage.vue')
      },
      {
        path: 'album',
        component: () => import('../views/tabs/AlbumPage.vue')
      },
      {
        path: 'profile',
        component: () => import('../views/tabs/ProfilePage.vue')
      },
      {
        path: 'about',
        component: () => import('../views/tabs/AboutPage.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
