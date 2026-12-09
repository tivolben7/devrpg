import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'dashboard',
    component: () => import('@/views/DashboardView.vue'),
    meta: { title: 'Дашборд', section: 'Мир' },
  },
  {
    path: '/map',
    name: 'world-map',
    component: () => import('@/views/WorldMapView.vue'),
    meta: { title: 'Карта мира', section: 'Мир' },
  },
  {
    path: '/skills',
    name: 'skill-tree',
    component: () => import('@/views/SkillTreeView.vue'),
    meta: { title: 'Дерево навыков', section: 'Мир' },
  },
  {
    path: '/academy',
    name: 'academy',
    component: () => import('@/views/AcademyView.vue'),
    meta: { title: 'Академия', section: 'Обучение' },
  },
  {
    path: '/lesson/:id',
    name: 'lesson',
    component: () => import('@/views/LessonView.vue'),
    meta: { title: 'Урок', section: 'Обучение' },
  },
  {
    path: '/laboratory',
    name: 'laboratory',
    component: () => import('@/views/LaboratoryView.vue'),
    meta: { title: 'Лаборатория', section: 'Обучение' },
  },
  {
    path: '/projects',
    name: 'projects',
    component: () => import('@/views/ProjectsView.vue'),
    meta: { title: 'Проекты', section: 'Обучение' },
  },
  {
    path: '/projects/:id',
    name: 'project-detail',
    component: () => import('@/views/ProjectDetailView.vue'),
    meta: { title: 'Проект', section: 'Обучение' },
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('@/views/ProfileView.vue'),
    meta: { title: 'Профиль', section: 'Развитие' },
  },
  {
    path: '/admin',
    name: 'admin',
    component: () => import('@/views/AdminView.vue'),
    meta: { title: 'Админ-панель', section: 'Развитие' },
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
    meta: { title: 'Вход', section: 'Аккаунт' },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/RegisterView.vue'),
    meta: { title: 'Регистрация', section: 'Аккаунт' },
  },
  {
    path: '/forgot-password',
    name: 'forgot-password',
    component: () => import('@/views/ForgotPasswordView.vue'),
    meta: { title: 'Восстановление пароля', section: 'Аккаунт' },
  },
  {
    path: '/reset-password',
    name: 'reset-password',
    component: () => import('@/views/ResetPasswordView.vue'),
    meta: { title: 'Новый пароль', section: 'Аккаунт' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: 'Страница не найдена', section: 'Мир' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  const title = (to.meta.title as string | undefined) ?? 'Developer RPG Academy'
  document.title = `${title} · Developer RPG Academy`
})

export default router
