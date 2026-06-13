<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  Upload,
  User,
  Mail,
  Edit3,
  Trash2,
  Check,
  X,
  Clock,
  Sparkles,
  Camera,
  BookOpen,
} from 'lucide-vue-next'
import { useAuth } from '@/store/auth'

const router = useRouter()
const { state, isLoggedIn, myUploads, updateProfile, deleteUpload, logout } = useAuth()

const editing = ref(false)
const draftBio = ref('')
const draftEmail = ref('')
const draftAvatar = ref('')
const fileRef = ref<HTMLInputElement | null>(null)

onMounted(() => {
  if (!isLoggedIn.value) {
    router.replace('/login')
  }
})

const items = computed(() => myUploads(state.currentUser?.username))
const user = computed(() => state.currentUser)

function startEdit() {
  if (!user.value) return
  draftBio.value = user.value.bio
  draftEmail.value = user.value.email
  draftAvatar.value = user.value.avatar
  editing.value = true
}

function cancelEdit() {
  editing.value = false
  draftBio.value = ''
  draftEmail.value = ''
  draftAvatar.value = ''
}

function saveProfile() {
  updateProfile({
    bio: draftBio.value.trim() || '这个人很懒，还没写简介 ~',
    email: draftEmail.value.trim() || user.value?.email,
    avatar: draftAvatar.value || user.value?.avatar,
  })
  editing.value = false
}

function onAvatarPick(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    draftAvatar.value = reader.result as string
  }
  reader.readAsDataURL(file)
}

function removeItem(id: string) {
  if (confirm('确定删除这件作品吗？')) {
    deleteUpload(id)
  }
}

function formatDate(iso: string) {
  const d = new Date(iso)
  const now = new Date()
  const diff = Math.floor((now.getTime() - d.getTime()) / 1000)
  if (diff < 60) return '刚刚'
  if (diff < 3600) return `${Math.floor(diff / 60)} 分钟前`
  if (diff < 3600 * 24) return `${Math.floor(diff / 3600)} 小时前`
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function doLogout() {
  logout()
  router.push('/')
}
</script>

<template>
  <section class="page-wrap">
    <!-- Header card -->
    <div class="relative glass rounded-[2.5rem] p-8 md:p-10 overflow-hidden fade-in-up">
      <div class="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-[#ffb0c2] to-[#b08cff] opacity-30 blur-3xl rounded-full -translate-y-20 translate-x-20"></div>
      <div class="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-br from-[#7ad6a8] to-[#4ec8c8] opacity-20 blur-3xl rounded-full translate-y-20 -translate-x-20"></div>

      <div class="relative flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
        <!-- Avatar -->
        <div class="relative group">
          <div class="w-28 h-28 md:w-32 md:h-32 rounded-[2.5rem] overflow-hidden ring-4 ring-white shadow-xl bg-gradient-to-br from-[#ff9eb5] to-[#b08cff]">
            <img
              v-if="editing ? draftAvatar : user?.avatar"
              :src="editing ? draftAvatar : user?.avatar"
              class="w-full h-full object-cover"
              alt="avatar"
            />
            <div v-else class="w-full h-full flex items-center justify-center text-white text-4xl font-bold">
              {{ user?.username?.[0]?.toUpperCase() }}
            </div>
          </div>
          <button
            v-if="editing"
            class="absolute bottom-2 right-2 w-10 h-10 rounded-2xl bg-white shadow-lg text-[#6b5b8b] hover:text-[#8c5cff] transition flex items-center justify-center"
            @click="fileRef?.click()"
            title="更换头像"
          >
            <Camera class="w-5 h-5" />
          </button>
          <input ref="fileRef" type="file" accept="image/*" class="hidden" @change="onAvatarPick" />
        </div>

        <!-- Info -->
        <div class="flex-1 text-center md:text-left">
          <div class="inline-flex chip mb-3">
            <Sparkles class="w-3.5 h-3.5" /> 个人中心
          </div>
          <h1 class="text-3xl md:text-4xl font-extrabold text-[#3b2e55] mb-2">
            {{ user?.username }}
          </h1>
          <p class="text-[#6b5b8b] mb-5 max-w-xl" v-if="!editing">{{ user?.bio }}</p>

          <div v-if="editing" class="space-y-3 mb-4 max-w-xl mx-auto md:mx-0">
            <label class="flex flex-col gap-1">
              <span class="text-xs font-semibold text-[#6b5b8b] flex items-center gap-1"><Mail class="w-3.5 h-3.5" /> 邮箱</span>
              <input v-model="draftEmail" class="input" type="email" placeholder="你的邮箱" />
            </label>
            <label class="flex flex-col gap-1">
              <span class="text-xs font-semibold text-[#6b5b8b] flex items-center gap-1"><BookOpen class="w-3.5 h-3.5" /> 个人简介</span>
              <textarea
                v-model="draftBio"
                rows="3"
                class="input resize-none"
                placeholder="介绍一下你自己吧…"
                maxlength="200"
              ></textarea>
              <span class="text-xs text-[#8a7ab0] text-right">{{ draftBio.length }} / 200</span>
            </label>
          </div>

          <div class="flex flex-wrap items-center justify-center md:justify-start gap-2 text-sm text-[#6b5b8b]">
            <span class="chip"><User class="w-3.5 h-3.5" /> {{ user?.username }}</span>
            <span class="chip"><Mail class="w-3.5 h-3.5" /> {{ user?.email }}</span>
            <span class="chip"><Clock class="w-3.5 h-3.5" /> 加入于 {{ new Date(user?.createdAt ?? Date.now()).getFullYear() }} 年</span>
          </div>

          <div class="flex flex-wrap justify-center md:justify-start gap-3 mt-5">
            <button v-if="!editing" class="btn-primary !py-2.5 !px-5 text-sm" @click="startEdit">
              <Edit3 class="w-4 h-4" /> 编辑资料
            </button>
            <template v-else>
              <button class="btn-primary !py-2.5 !px-5 text-sm" @click="saveProfile">
                <Check class="w-4 h-4" /> 保存
              </button>
              <button class="btn-ghost !py-2.5 !px-5 text-sm" @click="cancelEdit">
                <X class="w-4 h-4" /> 取消
              </button>
            </template>
            <button class="btn-ghost !py-2.5 !px-5 text-sm" @click="router.push('/upload')">
              <Upload class="w-4 h-4" /> 上传新作品
            </button>
            <button class="btn-ghost !py-2.5 !px-5 text-sm" @click="doLogout">
              退出登录
            </button>
          </div>
        </div>

        <!-- Stats -->
        <div class="w-full md:w-auto grid grid-cols-3 md:grid-cols-1 gap-3 md:min-w-[160px]">
          <div class="glass rounded-2xl p-4 text-center">
            <div class="text-2xl font-bold gradient-text">{{ items.length }}</div>
            <div class="text-xs text-[#7a6a9a] mt-1">我的作品</div>
          </div>
          <div class="glass rounded-2xl p-4 text-center hidden md:block">
            <div class="text-2xl font-bold gradient-text">{{ state.uploads.length }}</div>
            <div class="text-xs text-[#7a6a9a] mt-1">全站作品</div>
          </div>
          <div class="glass rounded-2xl p-4 text-center hidden md:block">
            <div class="text-2xl font-bold gradient-text">{{ state.users.length }}</div>
            <div class="text-xs text-[#7a6a9a] mt-1">创作者</div>
          </div>
        </div>
      </div>
    </div>

    <!-- My uploads -->
    <section class="pt-10">
      <div class="flex items-end justify-between mb-7 fade-in-up">
        <div>
          <div class="inline-flex chip mb-3">
            <Sparkles class="w-3.5 h-3.5" /> 作品墙
          </div>
          <h2 class="text-2xl md:text-3xl font-bold">
            我的<span class="gradient-text">创作集</span>
          </h2>
        </div>
        <span class="text-sm text-[#8a7ab0]">共 {{ items.length }} 件作品</span>
      </div>

      <div v-if="items.length === 0" class="glass rounded-3xl p-14 text-center fade-in-up">
        <div class="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-[#ffb0c2] to-[#b08cff] flex items-center justify-center mb-5">
          <BookOpen class="w-9 h-9 text-white" />
        </div>
        <h3 class="text-xl font-bold text-[#3b2e55] mb-2">创作集是空的</h3>
        <p class="text-[#6b5b8b] mb-6">从上传你的第一张图片、写下第一段文字开始吧。</p>
        <button class="btn-primary" @click="router.push('/upload')">
          <Upload class="w-4 h-4" /> 立即上传
        </button>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(item, idx) in items"
          :key="item.id"
          class="glass rounded-3xl overflow-hidden card-hover fade-in-up group relative"
          :style="{ animationDelay: `${idx * 80}ms` }"
        >
          <div class="relative aspect-[4/3] overflow-hidden">
            <img
              :src="item.image"
              :alt="item.title"
              class="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <button
              class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-[#5a4a7a] hover:text-rose-500 shadow flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
              @click="removeItem(item.id)"
              title="删除"
            >
              <Trash2 class="w-4 h-4" />
            </button>
          </div>
          <div class="p-5">
            <div class="flex items-start justify-between gap-3 mb-2">
              <h3 class="font-bold text-lg text-[#3b2e55]">{{ item.title }}</h3>
              <span class="text-xs text-[#8a7ab0] flex items-center gap-1 whitespace-nowrap">
                <Clock class="w-3 h-3" />
                {{ formatDate(item.createdAt) }}
              </span>
            </div>
            <p class="text-sm text-[#6b5b8b] leading-relaxed">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>
  </section>
</template>
