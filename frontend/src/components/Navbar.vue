<template>
  <nav class="glass sticky top-0 z-50 px-4 py-3 mb-6 shadow-md border-b border-primary-800">
    <div class="max-w-7xl mx-auto flex items-center justify-between">
      <router-link to="/" class="flex items-center gap-2 group">
        <div class="w-10 h-10 bg-accent-500 rounded-xl flex items-center justify-center text-white shadow-[var(--shadow-glow)] group-hover:rotate-12 transition-transform duration-300">
          <span class="font-bold text-xl">G</span>
        </div>
        <span class="text-xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-primary-400 group-hover:from-accent-400 group-hover:to-accent-600 transition-all duration-300">
          Diolay
        </span>
      </router-link>

      <div class="flex items-center gap-6">
        <router-link v-if="authStore.isAdmin" to="/admin" class="text-primary-300 font-medium hover:text-accent-400 transition-colors hidden md:block">
          Admin
        </router-link>
        
        <div class="flex items-center gap-3 pl-6 border-l border-primary-800">
          <div class="text-right hidden sm:block">
            <p class="text-sm font-bold text-white">{{ authStore.user?.name }}</p>
            <p class="text-xs text-accent-500 font-medium">Saldo: ${{ Number(authStore.user?.balance || 0).toFixed(2) }}</p>
          </div>
          <button @click="handleLogout" title="Cerrar sesión" class="w-10 h-10 rounded-xl bg-primary-900 border border-primary-800 flex items-center justify-center text-primary-400 hover:bg-red-500/10 hover:border-red-500/50 hover:text-red-500 hover:shadow-[0_0_10px_rgba(239,68,68,0.3)] transition-all duration-300 group">
            <svg class="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from '../store/auth';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

const handleLogout = () => {
  authStore.logout();
  router.push('/login');
};
</script>
