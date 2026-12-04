import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/events' },
    { path: '/login', name: 'login', component: () => import('@/views/LoginView.vue') },
    { path: '/events', name: 'events', component: () => import('@/views/EventsView.vue'), meta: { requiresAuth: true } },
    { path: '/times', name: 'times', component: () => import('@/views/TimesView.vue'), meta: { requiresAuth: true } },
    //{ path: '/profile', name: 'profile', component: () => import('@/views/ProfileView.vue'), meta: { requiresAuth: true } },
  ],
})

/** Signed-out visitors go to /login; signed-in visitors skip /login. */
router.beforeEach(async to => {
  const auth = useAuthStore()
  await auth.init()
  if (to.meta.requiresAuth && !auth.user) return { name: 'login' }
  if (to.name === 'login' && auth.user) return { name: 'events' }
})

export default router
