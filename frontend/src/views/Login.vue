<template>
  <div class="min-h-screen flex items-center justify-center p-4  relative overflow-hidden">
    <!-- Ambient glowing blob -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96  rounded-full blur-[100px] pointer-events-none"></div>
    
    <div class="card w-full max-w-md animate-fade-in relative z-10 border-primary-800 bg-primary-950/80 backdrop-blur-xl">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-black text-white inline-block pb-1"><span class="text-accent-500">Dio</span>lay</h1>
        <p class="text-primary-400 mt-2 font-medium">Bienvenido de nuevo, pensionado</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-5">
        <div>
          <label class="block text-sm font-bold text-primary-300 mb-1.5">Correo Electrónico</label>
          <input 
            v-model="email"
            type="email" 
            placeholder="nombre@ejemplo.com"
            class="input-field"
            required
          />
        </div>

        <div>
          <label class="block text-sm font-bold text-primary-300 mb-1.5">Contraseña</label>
          <input 
            v-model="password"
            type="password" 
            placeholder="••••••••"
            class="input-field"
            required
          />
        </div>

        <div v-if="authStore.error" class="text-red-400 text-sm bg-red-500/10 p-3 rounded-lg border border-red-500/20 italic">
          {{ authStore.error }}
        </div>

        <button 
          type="submit" 
          class="btn-primary w-full mt-2"
          :disabled="authStore.loading"
        >
          <span v-if="authStore.loading" class="flex items-center justify-center gap-2">
            <svg class="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            Cargando...
          </span>
          <span v-else>Iniciar Sesión</span>
        </button>
      </form>

      <p class="text-center mt-6 text-primary-400">
        ¿No tienes cuenta? 
        <router-link to="/register" class="text-accent-500 font-bold hover:text-accent-400 hover:underline transition-colors">Regístrate aquí</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../store/auth';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

const email = ref('');
const password = ref('');

const handleLogin = async () => {
  const success = await authStore.login(email.value, password.value);
  if (success) {
    if (authStore.isAdmin) {
      router.push('/admin');
    } else {
      router.push('/');
    }
  }
};
</script>
