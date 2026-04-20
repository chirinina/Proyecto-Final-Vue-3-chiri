<template>
  <div class="min-h-screen bg-black">
    <Navbar />
    
    <main class="max-w-7xl mx-auto px-4 pb-20 relative z-10">
      <!-- Header & Search -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 animate-fade-in">
        <div>
          <h2 class="text-3xl font-black text-white">Menú del Día</h2>
          <p class="text-primary-400 mt-1">Reserva tu plato favorito antes de que se agote</p>
        </div>
        
        <div class="flex items-center gap-2 bg-primary-950 p-2 rounded-2xl shadow-sm border border-primary-800 max-w-md w-full focus-within:border-accent-500 focus-within:shadow-[var(--shadow-border-glow)] transition-all">
          <svg class="w-5 h-5 text-primary-400 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Buscar plato..."
            class="bg-transparent border-none outline-none w-full px-2 py-1 text-white placeholder-primary-500"
          />
        </div>
      </div>

      <!-- Filters -->
      <div class="flex items-center gap-3 mb-8 overflow-x-auto pb-2 no-scrollbar">
        <button
          @click="selectedCategoryId = null"
          :class="[
            'px-6 py-2 rounded-xl font-bold transition-all duration-300 whitespace-nowrap border',
            selectedCategoryId === null
              ? 'bg-accent-500 text-white border-accent-500 shadow-[var(--shadow-glow)] scale-105'
              : 'bg-primary-900 text-primary-300 border-primary-800 hover:border-accent-500 hover:text-white'
          ]"
        >
          Todos
        </button>

        <button
          v-for="cat in categories"
          :key="cat.id"
          @click="selectedCategoryId = cat.id"
          :class="[
            'px-6 py-2 rounded-xl font-bold transition-all duration-300 whitespace-nowrap border',
            selectedCategoryId === cat.id
              ? 'bg-accent-500 text-white border-accent-500 shadow-[var(--shadow-glow)] scale-105'
              : 'bg-primary-900 text-primary-300 border-primary-800 hover:border-accent-500 hover:text-white'
          ]"
        >
          {{ cat.name }}
        </button>
      </div>

      <!-- Menu Grid -->
      <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="i in 6" :key="i" class="card h-80 animate-pulse bg-primary-900 border-primary-800"></div>
      </div>

      <div v-else-if="filteredMenus.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="menu in filteredMenus" 
          :key="menu.id"
          class="group card relative overflow-hidden p-0 flex flex-col h-full"
        >
          <!-- Image -->
          <div class="h-48 overflow-hidden relative">
            <img 
              :src="menu.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=500'" 
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              alt="Plato"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-primary-950 to-transparent opacity-80 pointer-events-none"></div>
            <div class="absolute top-4 right-4 px-3 py-1 bg-black/80 backdrop-blur border border-primary-800 rounded-full text-xs font-bold shadow-[0_0_10px_rgba(0,0,0,0.5)] text-accent-500">
              {{ menu.category?.name }}
            </div>
            <div v-if="!menu.is_available" class="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center">
              <span class="px-6 py-2 bg-red-600/90 text-white border border-red-500 font-black rounded-xl rotate-12 uppercase tracking-widest shadow-[0_0_20px_rgba(220,38,38,0.5)]">
                Agotado
              </span>
            </div>
          </div>

          <div class="p-6 flex flex-col flex-grow relative z-10">
            <h3 class="text-xl font-bold text-white mb-2 truncate group-hover:text-accent-500 transition-colors">{{ menu.title }}</h3>
            <p class="text-primary-400 text-sm line-clamp-2 mb-4 flex-grow">{{ menu.description }}</p>
            
            <div class="flex items-center justify-between mt-auto pt-4 border-t border-primary-800/50">
              <span class="text-2xl font-black text-white">${{ Number(menu.price || 0).toFixed(2) }}</span>
              <router-link 
                :to="'/menu/' + menu.id"
                :class="[
                  'btn-primary py-2 px-6',
                  !menu.is_available ? 'opacity-50 grayscale pointer-events-none' : ''
                ]"
              >
                Reservar
              </router-link>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-20">
        <div class="w-20 h-20 bg-primary-900/50 rounded-full flex items-center justify-center mx-auto mb-4 text-primary-500 ring-2 ring-primary-800">
          <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>
        <h3 class="text-xl font-bold text-white">No encontramos ningún plato</h3>
        <p class="text-primary-400 mt-2">Prueba con otra búsqueda o categoría</p>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import Navbar from '../components/Navbar.vue';
import api from '../services/api';

const menus = ref([]);
const loading = ref(true);
const searchQuery = ref('');
const selectedCategoryId = ref(null);
const categories = ref([]);

const fetchMenus = async () => {
  try {
    const response = await api.get('/menus?_expand=category');
    menus.value = response.data;
  } catch (error) {
    console.error('Error fetching menus:', error);
  }
};

const fetchCategories = async () => {
  try {
    const response = await api.get('/categories');
    categories.value = response.data;
  } catch (error) {
    console.error('Error fetching categories:', error);
  }
};

const filteredMenus = computed(() => {
  return menus.value.filter(menu => {
    const matchesSearch = menu.title.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
                          menu.description.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesCategory = selectedCategoryId.value === null || menu.categoryId === selectedCategoryId.value;
    return matchesSearch && matchesCategory;
  });
});

onMounted(async () => {
  try {
    await Promise.all([fetchCategories(), fetchMenus()]);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
