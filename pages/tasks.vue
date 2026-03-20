<script setup lang="ts">
import { 
  Plus, 
  Search, 
  Filter, 
  CheckCircle2, 
  Circle, 
  Clock, 
  AlertCircle,
  MoreVertical,
  Calendar
} from 'lucide-vue-next'
import { MOCK_TASKS, MOCK_USERS } from '~/constants/mockData'
import { formatDate } from '~/utils'

const activeTab = ref('all')
const tabs = [
  { id: 'all', name: 'All Tasks', count: 45 },
  { id: 'todo', name: 'To Do', count: 12 },
  { id: 'in-progress', name: 'In Progress', count: 18 },
  { id: 'done', name: 'Completed', count: 15 },
]

const getPriorityClass = (priority: string) => {
  switch (priority) {
    case 'high': return 'text-rose-600 bg-rose-50 border-rose-100'
    case 'medium': return 'text-amber-600 bg-amber-50 border-amber-100'
    case 'low': return 'text-emerald-600 bg-emerald-50 border-emerald-100'
    default: return 'text-slate-600 bg-slate-50 border-slate-100'
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'done': return CheckCircle2
    case 'in-progress': return Clock
    case 'todo': return Circle
    default: return AlertCircle
  }
}
</script>

<template>
  <div class="space-y-8">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold text-slate-900">My Tasks</h1>
        <p class="text-slate-500 mt-1">Track your daily tasks and personal productivity.</p>
      </div>
      <button class="btn btn-primary gap-2">
        <Plus class="w-4 h-4" />
        <span>Add New Task</span>
      </button>
    </div>

    <!-- Tabs & Search -->
    <div class="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
      <div class="flex border-b border-slate-200 w-full lg:w-auto">
        <button 
          v-for="tab in tabs" 
          :key="tab.id"
          @click="activeTab = tab.id"
          :class="[
            'px-6 py-3 text-sm font-medium transition-all relative',
            activeTab === tab.id 
              ? 'text-indigo-600' 
              : 'text-slate-500 hover:text-slate-700'
          ]"
        >
          {{ tab.name }}
          <span class="ml-2 px-1.5 py-0.5 rounded-full bg-slate-100 text-[10px] text-slate-500">{{ tab.count }}</span>
          <div v-if="activeTab === tab.id" class="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600"></div>
        </button>
      </div>

      <div class="flex items-center gap-3 w-full lg:w-auto">
        <div class="relative flex-1 lg:w-64">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="text" placeholder="Search tasks..." class="input pl-10 h-10" />
        </div>
        <button class="btn btn-secondary h-10 gap-2">
          <Filter class="w-4 h-4" />
          <span class="hidden md:inline">Filter</span>
        </button>
      </div>
    </div>

    <!-- Task List -->
    <div class="space-y-4">
      <div 
        v-for="task in MOCK_TASKS" 
        :key="task.id"
        class="card p-4 hover:border-indigo-200 transition-all group flex flex-col md:flex-row md:items-center gap-4"
      >
        <div class="flex items-center gap-4 flex-1">
          <button class="text-slate-300 hover:text-indigo-500 transition-colors">
            <component :is="getStatusIcon(task.status)" :class="['w-6 h-6', task.status === 'done' ? 'text-emerald-500' : '']" />
          </button>
          
          <div class="flex-1">
            <h3 :class="['font-semibold text-slate-900', task.status === 'done' ? 'line-through text-slate-400' : '']">
              {{ task.title }}
            </h3>
            <div class="flex items-center gap-3 mt-1">
              <span class="text-xs text-slate-400 flex items-center gap-1">
                <Briefcase class="w-3 h-3" />
                Project ID: {{ task.projectId }}
              </span>
              <span class="text-xs text-slate-400 flex items-center gap-1">
                <Calendar class="w-3 h-3" />
                {{ formatDate(task.dueDate) }}
              </span>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-4 md:pt-0">
          <div class="flex items-center gap-2">
            <span v-for="tag in task.tags" :key="tag" class="px-2 py-0.5 rounded bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase">
              {{ tag }}
            </span>
          </div>

          <div :class="['px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border', getPriorityClass(task.priority)]">
            {{ task.priority }}
          </div>

          <div class="flex items-center gap-3">
            <img :src="task.assignee.avatar" :alt="task.assignee.name" class="w-8 h-8 rounded-full border border-slate-100" />
            <button class="p-1 hover:bg-slate-100 rounded transition-colors">
              <MoreVertical class="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
      </div>

      <!-- Empty State Sample -->
      <div v-if="MOCK_TASKS.length === 0" class="card p-12 flex flex-col items-center justify-center text-center">
        <div class="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
          <CheckSquare class="w-8 h-8 text-slate-300" />
        </div>
        <h3 class="text-lg font-bold text-slate-900">No tasks found</h3>
        <p class="text-slate-500 mt-1 max-w-xs">It looks like you're all caught up! Enjoy your free time or start a new task.</p>
        <button class="btn btn-primary mt-6">Create Task</button>
      </div>
    </div>
  </div>
</template>
