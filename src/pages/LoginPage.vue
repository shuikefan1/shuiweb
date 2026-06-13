<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Lock, Mail, User, Sparkles, Eye, EyeOff, ArrowRight } from 'lucide-vue-next'
import { useAuth } from '@/store/auth'

const router = useRouter()
const { login, register, isLoggedIn } = useAuth()

const mode = ref<'login' | 'register'>('login')
const username = ref('')
const email = ref('')
const password = ref('')
const showPwd = ref(false)
const errorMsg = ref('')
const loading = ref(false)

const title = computed(() => (mode.value === 'login' ? '欢迎回来 ✨' : '创建你的账号 🌱'))
const subtitle = computed(() =>
  mode.value === 'login' ? '登录以继续浏览与创作你的精彩内容。' : '加入我们，一起记录美好瞬间。',
)

function switchMode() {
  mode.value = mode.value === 'login' ? 'register' : 'login'
  errorMsg.value = ''
}

async function submit() {
  errorMsg.value = ''
  loading.value = true
  await new Promise((r) => setTimeout(r, 400))
  let err: string | null = null
  if (mode.value === 'login') {
    err = login(username.value.trim(), password.value)
  } else {
    err = register({
      username: username.value.trim(),
      email: email.value.trim(),
      password: password.value,
    })
  }
  loading.value = false
  if (err) {
    errorMsg.value = err
    return
  }
  router.push('/')
}

function fillDemo() {
  username.value = 'demo'
  password.value = '123456'
}
</script>

<template>
  <section class="page-wrap">
    <div class="grid md:grid-cols-2 gap-10 items-center min-h-[70vh]">
      <!-- Left hero -->
      <div class="fade-in-up hidden md:block">
        <div class="inline-flex items-center gap-2 chip mb-5">
          <Sparkles class="w-3.5 h-3.5" />
          <span>{{ mode === 'login' ? '回到你的创作空间' : '开启你的分享之旅' }}</span>
        </div>
        <h1 class="text-4xl lg:text-5xl font-bold leading-tight mb-4">
          <span class="gradient-text">{{ title }}</span>
        </h1>
        <p class="text-[#6b5b8b] text-base md:text-lg mb-8 max-w-md">
          {{ subtitle }}
        </p>

        <div class="relative h-80 max-w-md float">
          <div class="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-[#ffd1dc] via-[#e0d3ff] to-[#cdf5f0] blur-2xl opacity-70"></div>
          <div class="relative glass rounded-[2rem] h-full overflow-hidden card-hover">
            <img
              src="https://images.unsplash.com/photo-1506905925346-211a1b660125?w=900&h=900&fit=crop"
              alt="cover"
              class="w-full h-full object-cover opacity-95"
            />
            <div class="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/50 via-black/20 to-transparent">
              <div class="text-white text-xl font-semibold">山川湖海，皆可入画</div>
              <div class="text-white/80 text-sm">用图片与文字，留住每一个闪光瞬间。</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right form -->
      <div class="fade-in-up">
        <div class="glass rounded-3xl p-7 md:p-9 max-w-md mx-auto">
          <div class="flex rounded-full p-1 mb-7 bg-white/60 border border-purple-100">
            <button
              class="flex-1 py-2 rounded-full text-sm font-semibold transition"
              :class="mode === 'login' ? 'bg-gradient-to-r from-[#ff6a88] to-[#8c5cff] text-white shadow' : 'text-[#6b5b8b]'"
              @click="switchMode"
            >
              登录
            </button>
            <button
              class="flex-1 py-2 rounded-full text-sm font-semibold transition"
              :class="mode === 'register' ? 'bg-gradient-to-r from-[#ff6a88] to-[#8c5cff] text-white shadow' : 'text-[#6b5b8b]'"
              @click="switchMode"
            >
              注册
            </button>
          </div>

          <div class="mb-5 md:hidden">
            <h2 class="gradient-text text-3xl font-bold">{{ title }}</h2>
            <p class="text-sm text-[#6b5b8b] mt-1">{{ subtitle }}</p>
          </div>

          <form @submit.prevent="submit" class="flex flex-col gap-4">
            <label class="flex flex-col gap-2">
              <span class="text-sm font-medium text-[#5a4a7a] flex items-center gap-1.5">
                <User class="w-4 h-4" /> 用户名
              </span>
              <input v-model="username" class="input" placeholder="请输入用户名" autocomplete="username" />
            </label>

            <label v-if="mode === 'register'" class="flex flex-col gap-2">
              <span class="text-sm font-medium text-[#5a4a7a] flex items-center gap-1.5">
                <Mail class="w-4 h-4" /> 邮箱
              </span>
              <input
                v-model="email"
                type="email"
                class="input"
                placeholder="you@example.com"
                autocomplete="email"
              />
            </label>

            <label class="flex flex-col gap-2">
              <span class="text-sm font-medium text-[#5a4a7a] flex items-center gap-1.5">
                <Lock class="w-4 h-4" /> 密码
              </span>
              <div class="relative">
                <input
                  v-model="password"
                  :type="showPwd ? 'text' : 'password'"
                  class="input pr-11"
                  placeholder="至少 6 位"
                  :autocomplete="mode === 'login' ? 'current-password' : 'new-password'"
                />
                <button
                  type="button"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-[#8a7ab0] hover:text-[#6b5b8b]"
                  @click="showPwd = !showPwd"
                >
                  <Eye v-if="showPwd" class="w-4 h-4" />
                  <EyeOff v-else class="w-4 h-4" />
                </button>
              </div>
            </label>

            <div v-if="errorMsg" class="text-sm text-rose-500 bg-rose-50 rounded-2xl px-3 py-2 border border-rose-100">
              {{ errorMsg }}
            </div>

            <button type="submit" class="btn-primary mt-2 w-full" :disabled="loading">
              <span v-if="loading">处理中…</span>
              <template v-else>
                <span>{{ mode === 'login' ? '立即登录' : '创建账号' }}</span>
                <ArrowRight class="w-4 h-4" />
              </template>
            </button>
          </form>

          <div v-if="mode === 'login'" class="mt-5 text-sm text-[#7a6a9a] flex items-center justify-between">
            <span>或尝试演示账号：</span>
            <button class="underline underline-offset-4 hover:text-[#6b5b8b]" @click="fillDemo">
              demo / 123456
            </button>
          </div>
        </div>

        <p v-if="isLoggedIn" class="text-center text-sm text-[#7a6a9a] mt-5">
          已登录？<RouterLink to="/" class="underline underline-offset-4 hover:text-[#6b5b8b]">返回主页</RouterLink>
        </p>
      </div>
    </div>
  </section>
</template>
