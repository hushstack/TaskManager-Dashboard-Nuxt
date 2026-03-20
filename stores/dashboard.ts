import { defineStore } from 'pinia'
import type { Project, Task, User } from '~/types'
import { MOCK_PROJECTS, MOCK_TASKS, MOCK_USERS } from '~/constants/mockData'

export const useDashboardStore = defineStore('dashboard', {
  state: () => ({
    projects: MOCK_PROJECTS as Project[],
    tasks: MOCK_TASKS as Task[],
    users: MOCK_USERS as User[],
    isLoading: false,
    error: null as string | null
  }),
  
  getters: {
    activeProjects: (state) => state.projects.filter(p => p.status === 'active'),
    completedProjects: (state) => state.projects.filter(p => p.status === 'completed'),
    todoTasks: (state) => state.tasks.filter(t => t.status === 'todo'),
    inProgressTasks: (state) => state.tasks.filter(t => t.status === 'in-progress')
  },
  
  actions: {
    async fetchDashboardData() {
      this.isLoading = true
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        // Data is already in state from mock constants
      } catch (err) {
        this.error = 'Failed to load dashboard data'
      } finally {
        this.isLoading = false
      }
    },
    
    addProject(project: Project) {
      this.projects.unshift(project)
    },
    
    updateTaskStatus(taskId: string, status: Task['status']) {
      const task = this.tasks.find(t => t.id === taskId)
      if (task) {
        task.status = status
      }
    }
  }
})
