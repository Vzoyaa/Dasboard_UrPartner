import { createRouter, createWebHistory } from 'vue-router'

const Dashboard = () => import('@/views/Dashboard.vue')
const UserPartner = () => import('@/views/UserPartner.vue')
const Client = () => import('@/views/Client.vue')

const routes = [
  { path: '/', name: 'Dashboard', component: Dashboard },
  { path: '/user-partner', name: 'UserPartner', component: UserPartner },
  { path: '/client', name: 'Client', component: Client },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() { return { top: 0 } }
})

export default router
