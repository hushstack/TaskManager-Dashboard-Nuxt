import type { User, Project, Task, DashboardStats } from '~/types'

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Alex Rivera', email: 'alex@example.com', avatar: 'https://picsum.photos/seed/alex/100/100', role: 'Product Designer' },
  { id: '2', name: 'Sarah Chen', email: 'sarah@example.com', avatar: 'https://picsum.photos/seed/sarah/100/100', role: 'Senior Developer' },
  { id: '3', name: 'James Wilson', email: 'james@example.com', avatar: 'https://picsum.photos/seed/james/100/100', role: 'Project Manager' },
  { id: '4', name: 'Elena Gomez', email: 'elena@example.com', avatar: 'https://picsum.photos/seed/elena/100/100', role: 'UI Designer' },
  { id: '5', name: 'Marcus Thorne', email: 'marcus@example.com', avatar: 'https://picsum.photos/seed/marcus/100/100', role: 'QA Engineer' }
]

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'Brand Identity Redesign',
    description: 'Complete overhaul of the corporate visual identity including logo, typography, and color palette.',
    status: 'active',
    progress: 65,
    dueDate: '2026-04-15',
    team: [MOCK_USERS[0], MOCK_USERS[1], MOCK_USERS[2]],
    category: 'Design',
    tasksCount: 24,
    completedTasksCount: 16
  },
  {
    id: 'p2',
    name: 'Mobile App Development',
    description: 'Building a cross-platform mobile application for the new e-commerce platform.',
    status: 'active',
    progress: 32,
    dueDate: '2026-06-20',
    team: [MOCK_USERS[1], MOCK_USERS[4]],
    category: 'Development',
    tasksCount: 48,
    completedTasksCount: 15
  },
  {
    id: 'p3',
    name: 'Q3 Marketing Campaign',
    description: 'Strategic planning and execution of the third quarter marketing initiatives.',
    status: 'on-hold',
    progress: 10,
    dueDate: '2026-09-01',
    team: [MOCK_USERS[2], MOCK_USERS[3]],
    category: 'Marketing',
    tasksCount: 12,
    completedTasksCount: 1
  },
  {
    id: 'p4',
    name: 'Website Optimization',
    description: 'Improving page load speeds and overall user experience for the main corporate site.',
    status: 'completed',
    progress: 100,
    dueDate: '2026-02-28',
    team: [MOCK_USERS[1], MOCK_USERS[0]],
    category: 'Development',
    tasksCount: 18,
    completedTasksCount: 18
  }
]

export const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    projectId: 'p1',
    title: 'Logo Sketching',
    description: 'Create initial concepts for the new logo.',
    status: 'done',
    priority: 'high',
    assignee: MOCK_USERS[0],
    dueDate: '2026-03-10',
    tags: ['Design', 'Creative']
  },
  {
    id: 't2',
    projectId: 'p1',
    title: 'Color Palette Selection',
    description: 'Define the primary and secondary color schemes.',
    status: 'in-progress',
    priority: 'medium',
    assignee: MOCK_USERS[3],
    dueDate: '2026-03-25',
    tags: ['Design']
  },
  {
    id: 't3',
    projectId: 'p2',
    title: 'API Integration',
    description: 'Connect the frontend with the backend services.',
    status: 'todo',
    priority: 'high',
    assignee: MOCK_USERS[1],
    dueDate: '2026-04-05',
    tags: ['Dev', 'Backend']
  }
]

export const MOCK_STATS: DashboardStats = {
  totalProjects: 12,
  activeTasks: 45,
  completedTasks: 128,
  teamMembers: 18,
  revenue: 24500,
  growth: 12.5
}
