import { createWebHistory, createRouter } from 'vue-router'
import { useAuthStore } from '../store/auth';
const HomePage  = () => import('../pages/HomePage.vue');
const Login = () => import('../pages/Login.vue');
const Register = () => import('../pages/Register.vue');
const CreatePostPage = () => import('../pages/CreatePostPage.vue');
const PostPage = () => import('../pages/PostPage.vue');
const ProfilePage = () => import('../pages/profilePage.vue');

const routes = [
  { path: '/', name: "home", component: HomePage },
  { path: '/auth/login', name: "login", meta: { guestOnly: true },component: Login },
  { path: '/auth/register', meta: { guestOnly: true }, component: Register },
  { path: '/create-post', name:"create-post", meta:{ requiresAuth: true }, component: CreatePostPage },
  { path: '/:detail', component: PostPage },
  { path: '/profile', meta: { requiresAuth: true },component: ProfilePage },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})


router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore();
  // Tunggu hingga sesi mencoba pulih
 // console.log(to.meta.requiresAuth)
  if (!authStore.getAccessToken) {
    await authStore.tryToRestoreSession();
  }
  const path =  from.name;
  if (to.meta.requiresAuth && !authStore.getAccessToken) {
    next({ 
      name: 'login',
      });
  } else if (to.meta.guestOnly && authStore.getAccessToken) {
    next({ name: path || "home"}); // Arahkan ke halaman utama jika sudah login
  } else {
    next();
  }
});

export default router;
