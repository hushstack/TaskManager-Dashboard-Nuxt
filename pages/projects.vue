<script setup lang="ts">
import { 
  Search, 
  Filter, 
  Plus, 
  MoreHorizontal, 
  LayoutGrid, 
  List,
  Calendar,
  MessageSquare,
  Paperclip
} from 'lucide-vue-next'
import { MOCK_PROJECTS } from '~/constants/mockData'
import { formatDate } from '~/utils'

const viewMode = ref<'grid' | 'list'>('grid')
const searchQuery = ref('')

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active': return 'bg-emerald-500'
    case 'completed': return 'bg-indigo-500'
    case 'on-hold': return 'bg-amber-500'
    default: return 'bg-slate-400'
  }
}
</script>

<template>
  <div class="space-y-8">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold text-slate-900">Projects</h1>
        <p class="text-slate-500 mt-1">Manage and track all your ongoing projects.</p>
      </div>
      <div class="flex items-center gap-3">
        <div class="flex bg-white border border-slate-200 rounded-lg p-1">
          <button 
            @click="viewMode = 'grid'"
            :class="['p-1.5 rounded-md transition-all', viewMode === 'grid' ? 'bg-slate-100 text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600']"
          >
            <LayoutGrid class="w-4 h-4" />
          </button>
          <button 
            @click="viewMode = 'list'"
            :class="['p-1.5 rounded-md transition-all', viewMode === 'list' ? 'bg-slate-100 text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600']"
          >
            <List class="w-4 h-4" />
          </button>
        </div>
        <button class="btn btn-primary gap-2">
          <Plus class="w-4 h-4" />
          <span>Create Project</span>
        </button>
      </div>
    </div>

    <!-- Filters & Search -->
    <div class="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
      <div class="relative w-full md:w-80">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="Search projects..." 
          class="input pl-10 h-10"
        />
      </div>
      <div class="flex items-center gap-3 w-full md:w-auto">
        <button class="btn btn-secondary h-10 gap-2 flex-1 md:flex-none">
          <Filter class="w-4 h-4" />
          <span>Filters</span>
        </button>
        <select class="input h-10 w-full md:w-40 py-0">
          <option>Sort by: Newest</option>
          <option>Sort by: Progress</option>
          <option>Sort by: Deadline</option>
        </select>
      </div>
    </div>

    <!-- Projects Grid -->
    <div v-if="viewMode === 'grid'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="project in MOCK_PROJECTS" :key="project.id" class="card group hover:shadow-md transition-all duration-300">
        <div class="p-6">
          <div class="flex items-start justify-between mb-4">
            <div :class="['px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-white', getStatusColor(project.status)]">
              {{ project.status }}
            </div>
            <button class="text-slate-400 hover:text-slate-600">
              <MoreHorizontal class="w-5 h-5" />
            </button>
          </div>
          
          <h3 class="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{{ project.name }}</h3>
          <p class="text-sm text-slate-500 mt-2 line-clamp-2 leading-relaxed">{{ project.description }}</p>
          
          <div class="mt-6 space-y-4">
            <div class="flex items-center justify-between text-sm">
              <span class="text-slate-500 font-medium">Progress</span>
              <span class="text-slate-900 font-bold">{{ project.progress }}%</span>
            </div>
            <div class="w-full bg-slate-100 rounded-full h-2">
              <div 
                class="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
                :style="{ width: project.progress + '%' }"
              ></div>
            </div>
          </div>
        </div>
        
        <div class="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
          <div class="flex -space-x-2">
            <img 
              v-for="member in project.team.slice(0, 3)" 
              :key="member.id"
              :src="member.avatar" 
              :alt="member.name"
              class="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm"
            />
            <div v-if="project.team.length > 3" class="w-8 h-8 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500 shadow-sm">
              +{{ project.team.length - 3 }}
            </div>
          </div>
          
          <div class="flex items-center gap-4 text-slate-400">
            <div class="flex items-center gap-1">
              <MessageSquare class="w-4 h-4" />
              <span class="text-xs font-medium">8</span>
            </div>
            <div class="flex items-center gap-1">
              <Paperclip class="w-4 h-4" />
              <span class="text-xs font-medium">12</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Projects List View (Simplified for demo) -->
    <div v-else class="card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead class="bg-slate-50 border-b border-slate-100">
            <tr>
              <th class="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Project</th>
              <th class="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
              <th class="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Progress</th>
              <th class="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Deadline</th>
              <th class="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="project in MOCK_PROJECTS" :key="project.id" class="hover:bg-slate-50/30 transition-colors">
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div :class="['w-2.5 h-2.5 rounded-full', getStatusColor(project.status)]"></div>
                  <span class="font-semibold text-slate-900">{{ project.name }}</span>
                </div>
              </td>
              <td class="px-6 py-4">
                <span class="text-sm text-slate-600 capitalize">{{ project.status }}</span>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-24 bg-slate-100 rounded-full h-1.5">
                    <div class="bg-indigo-600 h-1.5 rounded-full" :style="{ width: project.progress + '%' }"></div>
                  </div>
                  <span class="text-xs font-bold text-slate-600">{{ project.progress }}%</span>
                </div>
              </td>
              <td class="px-6 py-4 text-sm text-slate-600">
                {{ formatDate(project.dueDate) }}
              </td>
              <td class="px-6 py-4 text-right">
                <button class="p-1 hover:bg-slate-100 rounded transition-colors">
                  <MoreHorizontal class="w-5 h-5 text-slate-400" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
