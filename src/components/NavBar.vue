<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Home, Upload, User, LogOut, Menu, X, Sparkles } from 'lucide-vue-next'
import { useAuth } from '@/store/auth'

const { state, isLoggedIn, logout } = useAuth()
const open = ref(false)

const navItems = computed(() => [
  { to: '/', label: '主页', icon: Home },
  { to: '/upload', label: '上传', icon: Upload, requiresAuth: true },
  { to: '/me', label: '我的', icon: User, requiresAuth: true },
])

function handleLogout() {
  logout()
  open.value = false
}
</script>

<template>
  <header
    class="sticky top-0 z-40 px-4 md:px-8 pt-4"
  >
    <div class="glass rounded-3xl px-5 md:px-7 py-3 flex items-center justify-between max-w-6xl mx-auto">
      <RouterLink to="/" class="flex items-center gap-2 group">
        <div class="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#ff6a88] to-[#8c5cff] flex items-center justify-center shadow-lg shadow-purple-300/40 group-hover:scale-105 transition">
          <Sparkles class="w-5 h-5 text-white" />
        </div>
        <div class="leading-tight">
          <div class="gradient-text text-xl font-bold tracking-wide">MyWeb</div>
          <div class="text-[10px] text-[#8a7ab0]">记录你遇见的美好</div>
        </div>
      </RouterLink>

      <nav class="hidden md:flex items-center gap-7">
        <template v-for="item in navItems" :key="item.to">
          <RouterLink
            v-if="!item.requiresAuth || isLoggedIn"
            :to="item.to"
            class="nav-link flex items-center gap-1.5"
          >
            <component :is="item.icon" class="w-4 h-4" />
            {{ item.label }}
          </RouterLink>
        </template>
      </nav>

      <div class="hidden md:flex items-center gap-3">
        <template v-if="isLoggedIn && state.currentUser">
          <RouterLink to="/me" class="flex items-center gap-2 group">
            <img
              :src="state.currentUser.avatar"
              alt="avatar"
              class="w-9 h-9 rounded-full object-cover ring-2 ring-white shadow group-hover:ring-purple-300 transition"
            />
            <span class="text-sm font-medium text-[#5a4a7a]">
              {{ state.currentUser.username }}
            </span>
          </RouterLink>
          <button class="btn-ghost !py-1.5 !px-4 text-sm flex items-center gap-1.5" @click="handleLogout">
            <LogOut class="w-4 h-4" />
            退出
          </button>
        </template>
        <RouterLink v-else to="/login" class="btn-primary !py-2 !px-5 text-sm">
          登录 / 注册
        </RouterLink>
      </div>

      <button
        class="md:hidden p-2 rounded-xl text-[#5a4a7a] hover:bg-white/60 transition"
        @click="open = !open"
        aria-label="菜单"
      >
        <Menu v-if="!open" class="w-5 h-5" />
        <X v-else class="w-5 h-5" />
      </button>
    </div>

    <transition name="slide">
      <div
        v-if="open"
        class="md:hidden mt-2 max-w-6xl mx-auto glass rounded-3xl p-4 fade-in-up"
      >
        <div class="flex flex-col gap-1">
          <template v-for="item in navItems" :key="item.to">
            <RouterLink
              v-if="!item.requiresAuth || isLoggedIn"
              :to="item.to"
              class="flex items-center gap-3 px-4 py-3 rounded-2xl text-[#5a4a7a] hover:bg-white/70 transition"
              @click="open = false"
            >
              <component :is="item.icon" class="w-4 h-4" />
              {{ item.label }}
            </RouterLink>
          </template>
          <div class="my-2 border-t border-purple-200/50"></div>
          <template v-if="isLoggedIn && state.currentUser">
            <div class="flex items-center gap-3 px-4 py-3">
              <img :src="state.currentUser.avatar" class="w-9 h-9 rounded-full object-cover ring-2 ring-white" />
              <span class="text-sm font-medium text-[#5a4a7a]">{{ state.currentUser.username }}</span>
            </div>
            <button class="btn-ghost w-full !py-2.5 text-sm flex items-center justify-center gap-1.5" @click="handleLogout">
              <LogOut class="w-4 h-4" /> 退出登录
            </button>
          </template>
          <RouterLink
            v-else
            to="/login"
            class="btn-primary w-full !py-2.5 text-sm"
            @click="open = false"
          >
            登录 / 注册
          </RouterLink>
        </div>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
