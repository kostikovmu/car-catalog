import { createRouter, createWebHistory } from 'vue-router'
import CarListView from '../views/CarListView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: CarListView,
    },
    {
      path: '/car/:id',
      name: 'car-detail',
      component: () => import('../views/CarDetailView.vue'),
    },
  ],
})

export default router
