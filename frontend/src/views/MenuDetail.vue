<template>
  <div class="min-h-screen bg-black pb-20 relative z-10">
    <Navbar />
    
    <div v-if="loading" class="max-w-4xl mx-auto px-4 mt-8">
      <div class="card h-96 animate-pulse bg-primary-900 border-primary-800"></div>
    </div>

    <div v-else-if="menu" class="max-w-5xl mx-auto px-4 mt-8 animate-fade-in">
      <router-link to="/" class="inline-flex items-center text-primary-400 font-bold hover:text-accent-500 mb-6 transition-colors group">
        <svg class="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg> 
        Volver al Menú
      </router-link>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
        <!-- Image & Info -->
        <div class="card overflow-hidden p-0 border-primary-800 bg-primary-950 flex flex-col">
          <div class="h-80 w-full relative">
            <img 
              :src="menu.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800'" 
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-primary-950 to-transparent opacity-80 pointer-events-none"></div>
          </div>
          <div class="p-8 relative z-10 flex-grow flex flex-col">
            <h1 class="text-3xl font-black text-white mb-4">{{ menu.title }}</h1>
            <p class="text-primary-300 leading-relaxed mb-6 flex-grow">{{ menu.description }}</p>
            
            <div class="flex items-center justify-between p-4 bg-primary-900 border border-primary-800 rounded-xl">
              <span class="text-lg font-bold text-primary-400">Precio</span>
              <span class="text-3xl font-black text-accent-500">${{ Number(menu.price || 0).toFixed(2) }}</span>
            </div>
          </div>
        </div>

        <!-- Reservation Form -->
        <div class="card h-fit sticky top-24 border-accent-500/30 bg-primary-950 shadow-[0_0_30px_rgba(249,115,22,0.05)]">
          <h2 class="text-2xl font-black text-white mb-6">Reservar Ahora</h2>
          
          <form @submit.prevent="handleReservation" class="space-y-6">
            <div>
              <label class="block text-sm font-bold text-primary-300 mb-2">¿Dónde vas a comer?</label>
              <div class="grid grid-cols-2 gap-3">
                <button 
                  type="button" 
                  @click="location = 'Comedor'"
                  :class="[
                    'py-3 rounded-xl border-2 transition-all font-bold tracking-wide flex flex-col items-center gap-1',
                    location === 'Comedor' ? 'border-primary-500 bg-primary-500/20 text-white shadow-[0_0_15px_rgba(56,189,248,0.2)]' : 'border-primary-800 bg-primary-900 text-primary-500 hover:border-primary-600 hover:text-primary-300'
                  ]"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
                  En el Comedor
                </button>
                <button 
                  type="button" 
                  @click="location = 'Llevar'"
                  :class="[
                    'py-3 rounded-xl border-2 transition-all font-bold tracking-wide flex flex-col items-center gap-1',
                    location === 'Llevar' ? 'border-accent-500 bg-accent-500/20 text-white shadow-[var(--shadow-glow)]' : 'border-primary-800 bg-primary-900 text-primary-500 hover:border-accent-600 hover:text-primary-300'
                  ]"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg>
                  Para Llevar
                </button>
              </div>
            </div>

            <div>
              <label class="block text-sm font-bold text-primary-300 mb-2">Tamaño de Porción</label>
              <select v-model="portion" class="input-field py-3 text-lg font-bold bg-primary-900 border-primary-700 text-white">
                <option value="Completo">Plato Completo (Sopa + Segundo)</option>
                <option value="Solo Segundo">Solo Segundo / Plato Único</option>
              </select>
            </div>

            <div class="flex items-center gap-3 p-4 bg-primary-900 rounded-lg border border-primary-800">
              <svg class="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
              <span class="text-primary-300 font-medium capitalize">{{ new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) }}</span>
            </div>

            <div v-if="errorMessage" class="text-red-400 text-sm bg-red-500/10 p-3 rounded-lg border border-red-500/20 italic">
              {{ errorMessage }}
            </div>

            <button 
              type="submit" 
              class="btn-primary w-full py-4 text-xl flex items-center justify-center gap-3 font-black shadow-[var(--shadow-glow)]"
              :disabled="loadingSubmit"
            >
              <svg v-if="!loadingSubmit" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <span v-if="loadingSubmit" class="flex gap-2 items-center">
                <svg class="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                Procesando...
              </span>
              <span v-else>Confirmar Reserva</span>
            </button>
          </form>
        </div>
      </div>
    </div>

    <!-- Success Modal -->
    <div v-if="showSuccess" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div class="card max-w-sm w-full text-center py-10 animate-fade-in border-emerald-500/30 bg-primary-950 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
        <div class="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-400 scale-125 border border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
          <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <h2 class="text-2xl font-black text-white mb-2">¡Reserva Exitosa!</h2>
        <p class="text-primary-300 mb-8 font-medium">Te esperamos a la hora del servicio. ¡Buen provecho!</p>
        <button @click="router.push('/')" class="btn-primary w-full py-3 bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:bg-emerald-600 hover:shadow-[0_0_25px_rgba(16,185,129,0.6)] border-none">Volver al Inicio</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Navbar from '../components/Navbar.vue';
import api from '../services/api';
import { useAuthStore } from '../store/auth';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const menu = ref(null);
const loading = ref(true);
const loadingSubmit = ref(false);
const showSuccess = ref(false);
const errorMessage = ref('');

const location = ref('Comedor');
const portion = ref('Completo');

const fetchMenu = async () => {
  try {
    const response = await api.get(`/menus/${route.params.id}`);
    menu.value = response.data;
  } catch (error) {
    console.error('Error fetching menu:', error);
  } finally {
    loading.value = false;
  }
};

const handleReservation = async () => {
  loadingSubmit.value = true;
  errorMessage.value = '';
  try {
    if (!authStore.user?.id) {
      throw new Error('No se encontró el usuario autenticado');
    }
    await api.post('/reservations', {
      userId: authStore.user.id,
      menuId: menu.value.id,
      location: location.value,
      portion: portion.value,
      status: 'pending',
      date: new Date().toISOString().split('T')[0]
    });
    showSuccess.value = true;
  } catch (error) {
    errorMessage.value = error.response?.data?.message || 'Error al procesar la reserva';
  } finally {
    loadingSubmit.value = false;
  }
};

onMounted(fetchMenu);
</script>
