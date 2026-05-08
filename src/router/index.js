import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', redirect: '/phone' },
  {
    path: '/phone',
    name: 'Phone',
    component: () => import('@/pages/PhonePage.vue')
  },
  {
    path: '/car',
    name: 'Car',
    component: () => import('@/pages/CarPage.vue')
  },
  {
    path: '/cat',
    name: 'Cat',
    component: () => import('@/pages/CatPage.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
