export interface AdminOverview {
  users: {
    total: number
    admins: number
    new_last_week: number
    active_today: number
    active_last_week: number
    active_last_month: number
  }
  learning: {
    total_xp: number
    average_level: number
    lessons_completed: number
    quiz_attempts: number
    exercise_attempts: number
    exercise_solutions: number
    achievements_unlocked: number
    project_stages: number
    skills_mastered: number
    reviews_due: number
  }
  charts: {
    registrations: Record<string, number>
    activity: Record<string, number>
  }
  recent_activity: {
    id: number
    user: string | null
    type: string
    title: string
    xp: number
    at: string | null
  }[]
}

export interface AdminUserRow {
  id: number
  name: string
  email: string
  role: 'admin' | 'member'
  created_at: string | null
  last_seen_at: string | null
  last_activity_at: string | null
  xp: number
  level: number
  lessons_completed: number
  exercises_solved: number
  achievements: number
  streak: number
}

export interface AdminUsersResponse {
  data: AdminUserRow[]
  meta: { current_page: number; last_page: number; total: number; per_page: number }
}

export interface AdminUserDetail {
  user: {
    id: number
    name: string
    email: string
    role: 'admin' | 'member'
    created_at: string | null
    last_seen_at: string | null
    display_name: string | null
    goal: string | null
    xp: number
    level: number
    streak: number
    streak_best: number
    onboarding_goal: string | null
  }
  skills: {
    total: number
    by_level: Record<string, number>
    by_tech: Record<string, number>
  }
  lessons_by_territory: Record<string, number>
  quiz: { lesson: string; attempts: number; best: number; total: number; last_at: string | null }[]
  projects: { project_id: string; completed_stages: number; last_at: string | null }[]
  exercise: { attempts: number; passed: number; hints_used: number; xp_awarded: number }
  activity: { type: string; title: string; detail: string | null; xp: number; at: string | null }[]
  reviews_due: number
}

export interface AdminInvitation {
  id: number
  code: string
  email: string | null
  used_at: string | null
  expires_at: string | null
  created_at: string | null
}
