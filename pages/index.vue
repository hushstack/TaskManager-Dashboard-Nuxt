<script setup lang="ts">
import { 
  TrendingUp, 
  TrendingDown, 
  Briefcase, 
  CheckSquare, 
  Users, 
  Clock,
  MoreVertical,
  ArrowUpRight
} from 'lucide-vue-next'
import { MOCK_STATS, MOCK_PROJECTS, MOCK_USERS } from '~/constants/mockData'
import { formatDate } from '~/utils'

const stats = [
  { name: 'Total Projects', value: MOCK_STATS.totalProjects, icon: Briefcase, color: 'text-indigo-600', bg: 'bg-indigo-50', trend: 12, trendUp: true },
  { name: 'Active Tasks', value: MOCK_STATS.activeTasks, icon: CheckSquare, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: 8, trendUp: true },
  { name: 'Completed', value: MOCK_STATS.completedTasks, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', trend: 5, trendUp: false },
  { name: 'Team Members', value: MOCK_STATS.teamMembers, icon: Users, color: 'text-rose-600', bg: 'bg-rose-50', trend: 2, trendUp: true },
]

const getStatusClass = (status: string) => {
  switch (status) {
    case 'active': return 'bg-emerald-50 text-emerald-700 border-emerald-100'
    case 'completed': return 'bg-indigo-50 text-indigo-700 border-indigo-100'
    case 'on-hold': return 'bg-amber-50 text-amber-700 border-amber-100'
    default: return 'bg-slate-50 text-slate-700 border-slate-100'
  }
}
</script>

<template>
  <div class="space-y-8">
    <!-- Welcome Header -->
    <div class="flex items-end justify-between">
      <div>
        <h1 class="text-3xl font-bold text-slate-900">Dashboard Overview</h1>
        <p class="text-slate-500 mt-2">Welcome back, Alex! Here's what's happening with your projects today.</p>
      </div>
      <div class="flex gap-3">
        <button class="btn btn-secondary">Download Report</button>
        <button class="btn btn-primary">Manage Projects</button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="stat in stats" :key="stat.name" class="card p-6 flex flex-col justify-between">
        <div class="flex items-start justify-between">
          <div :class="['p-3 rounded-xl', stat.bg]">
            <component :is="stat.icon" :class="['w-6 h-6', stat.color]" />
          </div>
          <div :class="['flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full', stat.trendUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600']">
            <TrendingUp v-if="stat.trendUp" class="w-3 h-3" />
            <TrendingDown v-else class="w-3 h-3" />
            {{ stat.trend }}%
          </div>
        </div>
        <div class="mt-4">
          <p class="text-sm text-slate-500 font-medium">{{ stat.name }}</p>
          <h3 class="text-2xl font-bold text-slate-900 mt-1">{{ stat.value }}</h3>
        </div>
      </div>
    </div>

    <!-- Main Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Projects Table -->
      <div class="lg:col-span-2 card">
        <div class="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 class="text-lg font-bold text-slate-900">Recent Projects</h2>
          <NuxtLink to="/projects" class="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
            View All <ArrowUpRight class="w-4 h-4" />
          </NuxtLink>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead>
              <tr class="bg-slate-50/50">
                <th class="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Project Name</th>
                <th class="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th class="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Progress</th>
                <th class="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Due Date</th>
                <th class="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Team</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="project in MOCK_PROJECTS" :key="project.id" class="hover:bg-slate-50/50 transition-colors cursor-pointer">
                <td class="px-6 py-4">
                  <div class="flex flex-col">
                    <span class="font-semibold text-slate-900">{{ project.name }}</span>
                    <span class="text-xs text-slate-400">{{ project.category }}</span>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <span :class="['px-2.5 py-1 rounded-full text-xs font-medium border', getStatusClass(project.status)]">
                    {{ project.status.charAt(0).toUpperCase() + project.status.slice(1) }}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="w-full max-w-[100px]">
                    <div class="flex items-center justify-between mb-1">
                      <span class="text-xs font-medium text-slate-600">{{ project.progress }}%</span>
                    </div>
                    <div class="w-full bg-slate-100 rounded-full h-1.5">
                      <div class="bg-indigo-600 h-1.5 rounded-full" :style="{ width: project.progress + '%' }"></div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 text-sm text-slate-600">
                  {{ formatDate(project.dueDate) }}
                </td>
                <td class="px-6 py-4">
                  <div class="flex -space-x-2">
                    <img 
                      v-for="member in project.team.slice(0, 3)" 
                      :key="member.id"
                      :src="member.avatar" 
                      :alt="member.name"
                      class="w-7 h-7 rounded-full border-2 border-white object-cover"
                    />
                    <div v-if="project.team.length > 3" class="w-7 h-7 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-500">
                      +{{ project.team.length - 3 }}
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Activity / Team Sidebar -->
      <div class="space-y-8">
        <!-- Team Members -->
        <div class="card p-6">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-lg font-bold text-slate-900">Team Members</h2>
            <button class="text-slate-400 hover:text-slate-600">
              <MoreVertical class="w-5 h-5" />
            </button>
          </div>
          <div class="space-y-4">
            <div v-for="user in MOCK_USERS" :key="user.id" class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <img :src="user.avatar" :alt="user.name" class="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p class="text-sm font-semibold text-slate-900">{{ user.name }}</p>
                  <p class="text-xs text-slate-500">{{ user.role }}</p>
                </div>
              </div>
              <div class="w-2 h-2 rounded-full bg-emerald-500"></div>
            </div>
          </div>
          <button class="w-full mt-6 py-2 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-all">
            View All Members
          </button>
        </div>

        <!-- Project Progress Ring Card -->
        <div class="card p-6 bg-indigo-600 text-white">
          <h2 class="text-lg font-bold">Overall Progress</h2>
          <p class="text-indigo-100 text-sm mt-1">You're ahead of schedule!</p>
          
          <div class="flex justify-center my-8">
            <div class="relative w-32 h-32">
              <svg class="w-full h-full" viewBox="0 0 36 36">
                <path
                  class="text-indigo-500/30"
                  stroke-dasharray="100, 100"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                />
                <path
                  class="text-white"
                  stroke-dasharray="75, 100"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                />
              </svg>
              <div class="absolute inset-0 flex items-center justify-center">
                <span class="text-2xl font-bold">75%</span>
              </div>
            </div>
          </div>
          
          <div class="space-y-3">
            <div class="flex items-center justify-between text-sm">
              <span class="text-indigo-100">Completed Tasks</span>
              <span class="font-bold">128</span>
            </div>
            <div class="w-full bg-indigo-500/30 rounded-full h-1">
              <div class="bg-white h-1 rounded-full w-3/4"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
