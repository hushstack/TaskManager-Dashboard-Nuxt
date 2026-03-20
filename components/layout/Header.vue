<script setup lang="ts">
import { Search, Bell, Plus, ChevronDown } from 'lucide-vue-next'
import { MOCK_USERS } from '~/constants/mockData'

const user = MOCK_USERS[0]
const searchQuery = ref('')
</script>

<template>
  <header class="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-40">
    <!-- Search Bar -->
    <div class="relative w-96 max-w-md">
      <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
      <input 
        v-model="searchQuery"
        type="text" 
        placeholder="Search projects, tasks, team..." 
        class="input pl-10 bg-slate-50 border-transparent focus:bg-white focus:border-indigo-500"
      />
    </div>

    <!-- Right Actions -->
    <div class="flex items-center gap-6">
      <button class="btn btn-primary gap-2">
        <Plus class="w-4 h-4" />
        <span>New Project</span>
      </button>

      <div class="flex items-center gap-4 border-l border-slate-200 pl-6">
        <button class="relative p-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-colors">
          <Bell class="w-5 h-5" />
          <span class="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>

        <button class="flex items-center gap-3 p-1 hover:bg-slate-50 rounded-lg transition-colors">
          <img :src="user.avatar" :alt="user.name" class="w-9 h-9 rounded-full object-cover border border-slate-100" />
          <div class="text-left hidden md:block">
            <p class="text-sm font-semibold text-slate-900 leading-none">{{ user.name }}</p>
            <p class="text-xs text-slate-500 mt-1">{{ user.role }}</p>
          </div>
          <ChevronDown class="w-4 h-4 text-slate-400" />
        </button>
      </div>
    </div>
  </header>
</template>
