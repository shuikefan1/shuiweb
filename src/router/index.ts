import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import LoginPage from '@/pages/LoginPage.vue'
import UploadPage from '@/pages/UploadPage.vue'
import ProfilePage from '@/pages/ProfilePage.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: { title: '主页' },
  },
  {
    path: '/login',
    name: 'login',
    component: LoginPage,
    meta: { title: '登录 / 注册' },
  },
  {
    path: '/upload',
    name: 'upload',
    component: UploadPage,
    meta: { title: '上传', requiresAuth: true },
  },
  {
    path: '/me',
    name: 'me',
    component: ProfilePage,
    meta: { title: '我的', requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  },
})

router.beforeEach((to, _from, next) => {
  if (to.meta?.title) {
    document.title = `${to.meta.title as string} · MyWeb`
  }
  next()
})

export default router
