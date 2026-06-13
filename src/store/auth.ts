import { reactive, computed, watch } from 'vue'

export interface User {
  username: string
  email: string
  password: string
  avatar: string
  bio: string
  createdAt: string
}

export interface UploadItem {
  id: string
  title: string
  description: string
  image: string
  author: string
  createdAt: string
}

interface AuthState {
  currentUser: User | null
  users: User[]
  uploads: UploadItem[]
}

const STORAGE_KEY_USERS = 'myweb_users'
const STORAGE_KEY_CURRENT = 'myweb_current_user'
const STORAGE_KEY_UPLOADS = 'myweb_uploads'

function loadUsers(): User[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_USERS)
    if (raw) return JSON.parse(raw) as User[]
  } catch (_) {
    // ignore
  }
  const demo: User[] = [
    {
      username: 'demo',
      email: 'demo@example.com',
      password: '123456',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
      bio: '热爱生活与创作的人 ✨',
      createdAt: new Date().toISOString(),
    },
  ]
  localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(demo))
  return demo
}

function loadCurrent(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CURRENT)
    return raw ? (JSON.parse(raw) as User) : null
  } catch (_) {
    return null
  }
}

function loadUploads(): UploadItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_UPLOADS)
    if (raw) return JSON.parse(raw) as UploadItem[]
  } catch (_) {
    // ignore
  }
  const demo: UploadItem[] = [
    {
      id: 'demo-1',
      title: '黄昏的海岸线',
      description: '在旅途中邂逅的一场温柔日落，海浪与晚霞交织成一幅流动的画卷。',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=800&fit=crop',
      author: 'demo',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    },
    {
      id: 'demo-2',
      title: '山间清晨',
      description: '清晨的薄雾笼罩群山，鸟鸣在山谷中回荡，一切都如此宁静。',
      image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&h=800&fit=crop',
      author: 'demo',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    },
    {
      id: 'demo-3',
      title: '城市夜色',
      description: '霓虹闪烁的街头，人来人往，每一扇窗户背后都藏着一个故事。',
      image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200&h=800&fit=crop',
      author: 'demo',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    },
  ]
  localStorage.setItem(STORAGE_KEY_UPLOADS, JSON.stringify(demo))
  return demo
}

const state = reactive<AuthState>({
  currentUser: loadCurrent(),
  users: loadUsers(),
  uploads: loadUploads(),
})

watch(
  () => state.users,
  (val) => localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(val)),
  { deep: true },
)

watch(
  () => state.currentUser,
  (val) => {
    if (val) localStorage.setItem(STORAGE_KEY_CURRENT, JSON.stringify(val))
    else localStorage.removeItem(STORAGE_KEY_CURRENT)
  },
  { deep: true },
)

watch(
  () => state.uploads,
  (val) => localStorage.setItem(STORAGE_KEY_UPLOADS, JSON.stringify(val)),
  { deep: true },
)

export function useAuth() {
  const isLoggedIn = computed(() => state.currentUser !== null)

  function register(payload: { username: string; email: string; password: string }): string | null {
    if (!payload.username || !payload.email || !payload.password) {
      return '请完整填写所有字段'
    }
    if (payload.password.length < 6) {
      return '密码至少需要 6 位'
    }
    if (state.users.some((u) => u.username === payload.username)) {
      return '该用户名已被使用'
    }
    if (state.users.some((u) => u.email === payload.email)) {
      return '该邮箱已被注册'
    }
    const newUser: User = {
      username: payload.username,
      email: payload.email,
      password: payload.password,
      avatar: `https://api.dicebear.com/7.x/thumbs/svg?seed=${encodeURIComponent(payload.username)}`,
      bio: '这个人很懒，还没写简介 ~',
      createdAt: new Date().toISOString(),
    }
    state.users.push(newUser)
    state.currentUser = newUser
    return null
  }

  function login(username: string, password: string): string | null {
    const user = state.users.find((u) => u.username === username && u.password === password)
    if (!user) return '用户名或密码错误'
    state.currentUser = user
    return null
  }

  function logout() {
    state.currentUser = null
  }

  function updateProfile(patch: Partial<Pick<User, 'avatar' | 'bio' | 'email'>>) {
    if (!state.currentUser) return
    Object.assign(state.currentUser, patch)
    const idx = state.users.findIndex((u) => u.username === state.currentUser!.username)
    if (idx >= 0) Object.assign(state.users[idx], patch)
  }

  function addUpload(item: Omit<UploadItem, 'id' | 'author' | 'createdAt'>) {
    if (!state.currentUser) return
    const newItem: UploadItem = {
      ...item,
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      author: state.currentUser.username,
      createdAt: new Date().toISOString(),
    }
    state.uploads.unshift(newItem)
  }

  function deleteUpload(id: string) {
    const idx = state.uploads.findIndex((u) => u.id === id)
    if (idx >= 0) state.uploads.splice(idx, 1)
  }

  function myUploads(username?: string) {
    const who = username ?? state.currentUser?.username
    if (!who) return []
    return state.uploads.filter((u) => u.author === who)
  }

  return {
    state,
    isLoggedIn,
    register,
    login,
    logout,
    updateProfile,
    addUpload,
    deleteUpload,
    myUploads,
  }
}
