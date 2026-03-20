<script setup lang="ts">
import { 
  LayoutDashboard, 
  Briefcase, 
  CheckSquare, 
  Calendar, 
  BarChart3, 
  Settings, 
  Users,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-vue-next'

const isCollapsed = ref(false)
const route = useRoute()

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { name: 'Projects', icon: Briefcase, path: '/projects' },
  { name: 'Tasks', icon: CheckSquare, path: '/tasks' },
  { name: 'Calendar', icon: Calendar, path: '/calendar' },
  { name: 'Team', icon: Users, path: '/team' },
  { name: 'Analytics', icon: BarChart3, path: '/analytics' },
]

const bottomItems = [
  { name: 'Settings', icon: Settings, path: '/settings' },
]

const toggleSidebar = () => {
  isCollapsed.value = !isCollapsed.value
}
</script>

<template>
  <aside 
    :class="[
      'fixed left-0 top-0 h-screen bg-white border-r border-slate-200 transition-all duration-300 z-50 flex flex-col',
      isCollapsed ? 'w-20' : 'w-64'
    ]"
  >
    <!-- Logo Section -->
    <div class="h-20 flex items-center px-6 border-b border-slate-50">
      <div class="flex items-center gap-3 overflow-hidden">
        <div class="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
          <Briefcase class="text-white w-6 h-6" />
        </div>
        <span v-if="!isCollapsed" class="font-bold text-xl text-slate-900 whitespace-nowrap">ProManager</span>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
      <NuxtLink 
        v-for="item in navItems" 
        :key="item.path"
        :to="item.path"
        :class="[
          'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group relative',
          route.path === item.path 
            ? 'bg-indigo-50 text-indigo-600' 
            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
        ]"
      >
        <component :is="item.icon" :class="['w-5 h-5 flex-shrink-0', route.path === item.path ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600']" />
        <span v-if="!isCollapsed" class="font-medium whitespace-nowrap">{{ item.name }}</span>
        
        <!-- Tooltip for collapsed state -->
        <div v-if="isCollapsed" class="absolute left-full ml-4 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
          {{ item.name }}
        </div>
      </NuxtLink>
    </nav>

    <!-- Bottom Actions -->
    <div class="p-4 border-t border-slate-100 space-y-1">
      <NuxtLink 
        v-for="item in bottomItems" 
        :key="item.path"
        :to="item.path"
        class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors group relative"
      >
        <component :is="item.icon" class="w-5 h-5 flex-shrink-0 text-slate-400 group-hover:text-slate-600" />
        <span v-if="!isCollapsed" class="font-medium whitespace-nowrap">{{ item.name }}</span>
      </NuxtLink>

      <button 
        class="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-rose-500 hover:bg-rose-50 transition-colors group relative"
      >
        <LogOut class="w-5 h-5 flex-shrink-0" />
        <span v-if="!isCollapsed" class="font-medium whitespace-nowrap">Logout</span>
      </button>
    </div>

    <!-- Collapse Toggle -->
    <button 
      @click="toggleSidebar"
      class="absolute -right-3 top-24 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 shadow-sm z-50"
    >
      <ChevronLeft v-if="!isCollapsed" class="w-4 h-4" />
      <ChevronRight v-else class="w-4 h-4" />
    </button>
  </aside>
</template>
