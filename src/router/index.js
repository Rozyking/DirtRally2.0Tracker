import { createRouter, createWebHistory } from 'vue-router';

const routes = [
    { path: '/', redirect: '/events' },
    {
        path: '/events',
        name: 'events',
        component: () => import('@/views/EventsView.vue')
    },
    {
        path: '/times',
        name: 'times',
        component: () => import('@/views/TimesView.vue')
    }
    // Add /login and /profile later with auth guard
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
});

export default router;