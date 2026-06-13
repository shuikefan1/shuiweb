<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { Image, PenTool, Users, Sparkles, ArrowRight, Clock, User } from 'lucide-vue-next'
import { useAuth } from '@/store/auth'

const router = useRouter()
const { state, isLoggedIn } = useAuth()

const uploads = computed(() => state.uploads.slice(0, 9))

function formatDate(iso: string) {
  const d = new Date(iso)
  return `${d.getMonth() + 1} 月 ${d.getDate()} 日`
}

const features = [
  {
    icon: Image,
    title: '图片分享',
    desc: '轻上传你的精彩瞬间，让世界看到属于你的视角。',
    color: 'from-[#ff6a88] to-[#ffa37a]',
  },
  {
    icon: PenTool,
    title: '文字记录',
    desc: '用文字记录旅行与心情，让文字与画面共同讲述故事。',
    color: 'from-[#8c5cff] to-[#b08cff]',
  },
  {
    icon: Users,
    title: '个人空间',
    desc: '管理属于你自己的作品合集，随时回看，随时再出发。',
    color: 'from-[#4ec8c8] to-[#7ad6a8]',
  },
]
</script>

<template>
  <!-- Hero -->
  <section class="relative overflow-hidden">
    <div class="page-wrap pt-6 md:pt-10">
      <div class="grid lg:grid-cols-2 gap-10 items-center">
        <div class="fade-in-up">
          <div class="inline-flex items-center gap-2 chip mb-5">
            <Sparkles class="w-3.5 h-3.5" />
            用图片与文字，留住每一个美好瞬间
          </div>
          <h1 class="text-4xl md:text-6xl font-extrabold leading-tight mb-5">
            你好，<span class="gradient-text">{{ isLoggedIn && state.currentUser ? state.currentUser.username : '创作者' }}</span>
            <br />
            欢迎来到 MyWeb ✨
          </h1>
          <p class="text-[#5a4a7a] text-base md:text-lg mb-8 max-w-xl leading-relaxed">
            一个轻盈而优雅的个人创作空间。在这里你可以上传照片、记录文字，
            让每一次的灵感和旅途都拥有属于它的落脚点。
          </p>
          <div class="flex flex-wrap items-center gap-3">
            <button
              v-if="!isLoggedIn"
              class="btn-primary"
              @click="router.push('/login')"
            >
              立即开始
              <ArrowRight class="w-4 h-4" />
            </button>
            <button
              v-else
              class="btn-primary"
              @click="router.push('/upload')"
            >
              去上传作品
              <ArrowRight class="w-4 h-4" />
            </button>
            <button class="btn-ghost" @click="router.push('/me')">我的空间</button>
          </div>

          <div class="grid grid-cols-3 gap-4 mt-10 max-w-md">
            <div class="glass rounded-2xl p-4 text-center">
              <div class="text-2xl font-bold gradient-text">{{ state.uploads.length }}</div>
              <div class="text-xs text-[#7a6a9a] mt-1">作品总数</div>
            </div>
            <div class="glass rounded-2xl p-4 text-center">
              <div class="text-2xl font-bold gradient-text">{{ state.users.length }}</div>
              <div class="text-xs text-[#7a6a9a] mt-1">创作者</div>
            </div>
            <div class="glass rounded-2xl p-4 text-center">
              <div class="text-2xl font-bold gradient-text">∞</div>
              <div class="text-xs text-[#7a6a9a] mt-1">可能性</div>
            </div>
          </div>
        </div>

        <!-- Hero image collage -->
        <div class="relative h-[420px] md:h-[480px] fade-in-up">
          <div class="absolute -top-4 -left-4 w-40 h-40 md:w-56 md:h-56 rounded-[2rem] overflow-hidden glass rotate-[-6deg] float card-hover">
            <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=800&fit=crop" class="w-full h-full object-cover" alt="cover1" />
          </div>
          <div class="absolute top-10 right-0 w-44 h-44 md:w-64 md:h-64 rounded-[2rem] overflow-hidden glass rotate-[5deg] float card-hover" style="animation-delay: 1.2s">
            <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&h=800&fit=crop" class="w-full h-full object-cover" alt="cover2" />
          </div>
          <div class="absolute bottom-0 left-10 w-52 h-52 md:w-72 md:h-72 rounded-[2rem] overflow-hidden glass rotate-[-2deg] card-hover">
            <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=800&fit=crop" class="w-full h-full object-cover" alt="cover3" />
          </div>
          <div class="absolute bottom-8 right-10 w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden glass rotate-[8deg] float card-hover" style="animation-delay: 2.4s">
            <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&h=800&fit=crop" class="w-full h-full object-cover" alt="cover4" />
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Features -->
  <section class="page-wrap pt-4 md:pt-10">
    <div class="text-center mb-10 fade-in-up">
      <div class="inline-flex chip mb-3">
        <Sparkles class="w-3.5 h-3.5" /> 精选功能
      </div>
      <h2 class="text-3xl md:text-4xl font-bold mb-3">
        为你而设计的<span class="gradient-text">创作体验</span>
      </h2>
      <p class="text-[#6b5b8b] max-w-xl mx-auto">
        简洁而不简单，每一个细节都为你记录美好而优化。
      </p>
    </div>

    <div class="grid md:grid-cols-3 gap-6">
      <div
        v-for="(f, i) in features"
        :key="f.title"
        class="glass rounded-3xl p-7 card-hover fade-in-up"
        :style="{ animationDelay: `${i * 120}ms` }"
      >
        <div :class="['w-14 h-14 rounded-2xl flex items-center justify-center mb-5 text-white shadow-lg bg-gradient-to-br', f.color]">
          <component :is="f.icon" class="w-6 h-6" />
        </div>
        <h3 class="text-xl font-bold text-[#3b2e55] mb-2">{{ f.title }}</h3>
        <p class="text-[#6b5b8b] text-sm leading-relaxed">{{ f.desc }}</p>
      </div>
    </div>
  </section>

  <!-- Gallery -->
  <section class="page-wrap pt-6 md:pt-12">
    <div class="flex flex-wrap items-end justify-between mb-8 gap-4 fade-in-up">
      <div>
        <div class="inline-flex chip mb-3">
          <Image class="w-3.5 h-3.5" /> 最新作品
        </div>
        <h2 class="text-3xl md:text-4xl font-bold">
          来看看大家的<span class="gradient-text">灵感瞬间</span>
        </h2>
      </div>
      <button
        v-if="isLoggedIn"
        class="btn-primary"
        @click="router.push('/upload')"
      >
        我也想上传
        <ArrowRight class="w-4 h-4" />
      </button>
      <button
        v-else
        class="btn-primary"
        @click="router.push('/login')"
      >
        登录后上传
        <ArrowRight class="w-4 h-4" />
      </button>
    </div>

    <div v-if="uploads.length === 0" class="glass rounded-3xl p-10 text-center text-[#7a6a9a]">
      还没有人上传作品，来做第一个吧 🌱
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="(item, idx) in uploads"
        :key="item.id"
        class="glass rounded-3xl overflow-hidden card-hover fade-in-up group"
        :style="{ animationDelay: `${idx * 80}ms` }"
      >
        <div class="relative aspect-[4/3] overflow-hidden">
          <img
            :src="item.image"
            :alt="item.title"
            class="w-full h-full object-cover transition duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div class="absolute top-3 left-3 chip !bg-white/90 !text-[#6b5b8b]">
            <User class="w-3 h-3" />
            {{ item.author }}
          </div>
        </div>
        <div class="p-5">
          <div class="flex items-start justify-between gap-3 mb-2">
            <h3 class="font-bold text-lg text-[#3b2e55]">{{ item.title }}</h3>
            <span class="text-xs text-[#8a7ab0] flex items-center gap-1 whitespace-nowrap">
              <Clock class="w-3 h-3" />
              {{ formatDate(item.createdAt) }}
            </span>
          </div>
          <p class="text-sm text-[#6b5b8b] leading-relaxed line-clamp-3">
            {{ item.description }}
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="page-wrap pt-10 md:pt-16 pb-6">
    <div class="glass rounded-[2.5rem] p-10 md:p-14 relative overflow-hidden fade-in-up">
      <div class="absolute -top-10 -right-10 w-56 h-56 rounded-full bg-gradient-to-br from-[#ff9eb5] to-[#b08cff] opacity-30 blur-3xl"></div>
      <div class="absolute -bottom-12 -left-12 w-64 h-64 rounded-full bg-gradient-to-br from-[#7ad6a8] to-[#4ec8c8] opacity-30 blur-3xl"></div>
      <div class="relative grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 class="text-3xl md:text-4xl font-bold mb-3">
            准备好分享你的<span class="gradient-text">故事</span>了吗？
          </h3>
          <p class="text-[#5a4a7a] leading-relaxed">
            只需几秒，即可开启属于你自己的创作空间。
          </p>
        </div>
        <div class="flex justify-start md:justify-end gap-3">
          <button
            v-if="!isLoggedIn"
            class="btn-primary"
            @click="router.push('/login')"
          >
            立即登录 / 注册
            <ArrowRight class="w-4 h-4" />
          </button>
          <button
            v-else
            class="btn-primary"
            @click="router.push('/upload')"
          >
            开始创作
            <ArrowRight class="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
