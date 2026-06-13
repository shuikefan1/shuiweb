<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { useRouter } from 'vue-router'
import { UploadCloud, Image, X, Check, Link as LinkIcon, Sparkles } from 'lucide-vue-next'
import { useAuth } from '@/store/auth'

const router = useRouter()
const { isLoggedIn, addUpload, state } = useAuth()

const title = ref('')
const description = ref('')
const imageData = ref<string>('')
const dragging = ref(false)
const submitting = ref(false)
const success = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)
const urlMode = ref(false)
const urlValue = ref('')
const toast = ref('')

onMounted(() => {
  if (!isLoggedIn.value) {
    router.replace('/login')
  }
})

function handleFile(file: File) {
  if (!file.type.startsWith('image/')) {
    toast.value = '请上传图片文件'
    setTimeout(() => (toast.value = ''), 2500)
    return
  }
  if (file.size > 6 * 1024 * 1024) {
    toast.value = '图片大小不能超过 6MB'
    setTimeout(() => (toast.value = ''), 2500)
    return
  }
  const reader = new FileReader()
  reader.onload = () => {
    imageData.value = reader.result as string
    urlValue.value = ''
    urlMode.value = false
  }
  reader.readAsDataURL(file)
}

function onDrop(e: DragEvent) {
  e.preventDefault()
  dragging.value = false
  const files = e.dataTransfer?.files
  if (files && files[0]) handleFile(files[0])
}
function onDragOver(e: DragEvent) {
  e.preventDefault()
  dragging.value = true
}
function onDragLeave() {
  dragging.value = false
}

function onFileInput(e: Event) {
  const input = e.target as HTMLInputElement
  if (input.files && input.files[0]) handleFile(input.files[0])
}

function useUrl() {
  if (!urlValue.value.trim()) {
    toast.value = '请输入图片链接'
    setTimeout(() => (toast.value = ''), 2500)
    return
  }
  imageData.value = urlValue.value.trim()
  urlMode.value = true
}

function clearImage() {
  imageData.value = ''
  urlValue.value = ''
  urlMode.value = false
  if (fileInput.value) fileInput.value.value = ''
}

const canSubmit = computed(
  () => isLoggedIn.value && title.value.trim() && description.value.trim() && imageData.value,
)

async function submit() {
  if (!canSubmit.value) return
  submitting.value = true
  await new Promise((r) => setTimeout(r, 600))
  addUpload({
    title: title.value.trim(),
    description: description.value.trim(),
    image: imageData.value,
  })
  submitting.value = false
  success.value = true
  setTimeout(() => {
    title.value = ''
    description.value = ''
    imageData.value = ''
    success.value = false
    router.push('/me')
  }, 900)
}

let toastTimer: ReturnType<typeof setTimeout> | null = null
onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>

<template>
  <section class="page-wrap">
    <div class="grid lg:grid-cols-5 gap-8">
      <!-- Left: Title + desc -->
      <div class="lg:col-span-2 fade-in-up">
        <div class="inline-flex items-center gap-2 chip mb-4">
          <Sparkles class="w-3.5 h-3.5" />
          上传你的作品
        </div>
        <h1 class="text-4xl font-bold mb-3">
          分享你的<span class="gradient-text">精彩瞬间</span>
        </h1>
        <p class="text-[#5a4a7a] leading-relaxed mb-8">
          为你的作品起一个名字，写下它背后的故事，
          让它在你的个人空间里闪闪发光。
        </p>

        <div class="glass rounded-3xl p-6 space-y-5">
          <label class="flex flex-col gap-2">
            <span class="text-sm font-semibold text-[#5a4a7a]">作品标题</span>
            <input
              v-model="title"
              class="input"
              placeholder="例如：夏日黄昏的海边"
              maxlength="40"
            />
            <span class="text-xs text-[#8a7ab0] text-right">{{ title.length }} / 40</span>
          </label>

          <label class="flex flex-col gap-2">
            <span class="text-sm font-semibold text-[#5a4a7a]">文字介绍</span>
            <textarea
              v-model="description"
              rows="6"
              class="input resize-none"
              placeholder="写写这个作品背后的故事，或你想表达的心情…"
              maxlength="500"
            ></textarea>
            <span class="text-xs text-[#8a7ab0] text-right">{{ description.length }} / 500</span>
          </label>
        </div>

        <button
          class="btn-primary w-full mt-5 !py-3"
          :disabled="!canSubmit || submitting"
          @click="submit"
        >
          <template v-if="submitting">
            <svg class="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" opacity="0.25" />
              <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
            </svg>
            正在发布…
          </template>
          <template v-else-if="success">
            <Check class="w-4 h-4" /> 发布成功！
          </template>
          <template v-else>
            <UploadCloud class="w-4 h-4" />
            发布作品
          </template>
        </button>

        <p class="text-xs text-center text-[#8a7ab0] mt-4">
          当前账号：{{ state.currentUser?.username ?? '未登录' }}
        </p>
      </div>

      <!-- Right: image upload -->
      <div class="lg:col-span-3 fade-in-up" style="animation-delay: 120ms">
        <div class="glass rounded-3xl p-6">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-lg font-bold text-[#3b2e55] flex items-center gap-2">
              <Image class="w-5 h-5 text-[#8c5cff]" />
              封面图片
            </h2>
            <button
              v-if="imageData"
              class="text-sm text-[#8a7ab0] hover:text-rose-500 transition"
              @click="clearImage"
            >
              移除图片
            </button>
          </div>

          <!-- Upload zone -->
          <div
            v-if="!imageData"
            class="upload-zone flex flex-col items-center justify-center p-10 text-center cursor-pointer"
            :class="{ 'is-drag': dragging }"
            @drop="onDrop"
            @dragover="onDragOver"
            @dragleave="onDragLeave"
            @click="fileInput?.click()"
          >
            <div class="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#ff9eb5] to-[#b08cff] flex items-center justify-center shadow-lg mb-5">
              <UploadCloud class="w-9 h-9 text-white" />
            </div>
            <p class="font-semibold text-[#3b2e55] mb-1">点击选择图片 或 拖拽到此处</p>
            <p class="text-xs text-[#8a7ab0] mb-5">支持 JPG / PNG / WebP，最大 6MB</p>
            <button type="button" class="btn-ghost !px-5 !py-2 text-sm">选择文件</button>
            <input ref="fileInput" type="file" accept="image/*" class="hidden" @change="onFileInput" />

            <div class="flex items-center gap-3 mt-6 text-xs text-[#8a7ab0]">
              <span class="h-px w-12 bg-purple-200"></span>
              或使用图片链接
              <span class="h-px w-12 bg-purple-200"></span>
            </div>
            <div class="flex gap-2 mt-4 w-full max-w-md">
              <input
                v-model="urlValue"
                class="input !py-2 text-sm"
                placeholder="https://example.com/image.jpg"
                @keydown.enter.prevent="useUrl"
              />
              <button type="button" class="btn-primary !py-2 !px-4 text-sm flex items-center gap-1" @click="useUrl">
                <LinkIcon class="w-4 h-4" /> 使用
              </button>
            </div>
          </div>

          <!-- Preview -->
          <div v-else class="relative rounded-3xl overflow-hidden group">
            <img
              :src="imageData"
              class="w-full max-h-[520px] object-cover"
              alt="预览"
            />
            <div class="absolute top-4 right-4 flex gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition">
              <button class="rounded-full bg-white/90 px-4 py-2 text-sm text-[#5a4a7a] shadow hover:bg-white" @click="clearImage">
                <X class="w-4 h-4 inline mr-1" /> 更换
              </button>
            </div>
            <div v-if="urlMode" class="absolute bottom-4 left-4 chip !bg-white/90 !text-[#6b5b8b]">
              <LinkIcon class="w-3 h-3" /> URL 图片
            </div>
            <div v-else class="absolute bottom-4 left-4 chip !bg-white/90 !text-[#6b5b8b]">
              <Image class="w-3 h-3" /> 本地上传
            </div>
          </div>

          <!-- Tips -->
          <div class="mt-5 grid grid-cols-3 gap-3 text-xs">
            <div class="glass rounded-2xl p-3 text-center text-[#6b5b8b]">
              💡 高横向图片在卡片中展示更有氛围
            </div>
            <div class="glass rounded-2xl p-3 text-center text-[#6b5b8b]">
              📝 简短的介绍能让作品更有感染力
            </div>
            <div class="glass rounded-2xl p-3 text-center text-[#6b5b8b]">
              🌅 你可以随时在“我的”查看自己的作品
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <transition name="toast">
      <div
        v-if="toast"
        class="fixed bottom-8 left-1/2 -translate-x-1/2 px-5 py-3 rounded-2xl bg-[#3b2e55] text-white text-sm shadow-2xl"
      >
        {{ toast }}
      </div>
    </transition>
  </section>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 12px);
}
</style>
