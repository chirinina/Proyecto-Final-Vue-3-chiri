<template>
  <div class="min-h-screen bg-black">
    <Navbar />

	    <main class="max-w-7xl mx-auto px-4 pb-20 relative z-10">
	      <div class="flex items-center justify-between mb-8 animate-fade-in">
	        <div>
	          <h1 class="text-4xl font-black text-white">Panel de Control</h1>
	          <p class="text-primary-400 mt-1">Administra clientes, categorías, platos, reservas y finanzas</p>
	        </div>
        <div class="hidden md:flex items-center gap-4">
          <div class="p-4 bg-primary-950 rounded-2xl shadow-sm border border-primary-800 text-right">
            <p class="text-xs font-bold text-primary-400 uppercase tracking-widest">Recaudado Hoy</p>
            <p class="text-2xl font-black text-emerald-400">${{ Number(dailyRevenue || 0).toFixed(2) }}</p>
          </div>
        </div>
      </div>

      <!-- Tabs Navigation -->
      <div class="flex items-center gap-2 mb-8 bg-primary-950 p-1 rounded-2xl shadow-sm border border-primary-800 w-fit overflow-x-auto">
        <button 
          v-for="tab in tabs" 
          :key="tab.id"
          @click="activeTab = tab.id"
          :class="[
            'px-6 py-2.5 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 whitespace-nowrap',
            activeTab === tab.id 
              ? 'bg-accent-500 text-white shadow-[var(--shadow-glow)]' 
              : 'text-primary-400 hover:bg-primary-900 hover:text-white'
          ]"
        >
          <i :class="['lucide-' + tab.icon, 'w-5 h-5']"></i>
          {{ tab.label }}
        </button>
      </div>

      <!-- Tab Contents -->
	      <div v-if="activeTab === 'clients'" class="animate-fade-in">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-xl font-bold text-white">Directorio de Clientes</h3>
          <button @click="openCreateClient" class="btn-primary flex items-center gap-2">
            <i class="lucide-user-plus w-5 h-5"></i> Registrar Cliente
          </button>
	      </div>

	      <div v-if="activeTab === 'categories'" class="animate-fade-in">
	        <div class="flex justify-between items-center mb-6">
	          <h3 class="text-xl font-bold text-white">Gestión de Categorías</h3>
	          <button @click="openCreateCategory" class="btn-primary flex items-center gap-2">
	            <i class="lucide-plus w-5 h-5"></i> Nueva Categoría
	          </button>
	        </div>

	        <div class="card overflow-hidden p-0 border-primary-800">
	          <div class="overflow-x-auto">
	            <table class="w-full text-left">
	              <thead class="bg-primary-900/50 border-b border-primary-800">
	                <tr>
	                  <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase">Nombre</th>
	                  <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase">Platos</th>
	                  <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase text-right">Acción</th>
	                </tr>
	              </thead>
	              <tbody class="divide-y divide-primary-800/50">
	                <tr v-for="cat in categories" :key="cat.id" class="hover:bg-primary-900/40 transition-colors">
	                  <td class="px-6 py-4 font-bold text-white">{{ cat.name }}</td>
	                  <td class="px-6 py-4 text-primary-300">{{ countMenusByCategory(cat.id) }}</td>
	                  <td class="px-6 py-4 text-right">
	                    <div class="flex justify-end gap-2">
	                      <button @click="openEditCategory(cat)" class="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg hover:bg-indigo-500/20 transition-colors" title="Editar">
	                        <i class="lucide-pencil w-5 h-5"></i>
	                      </button>
	                      <button @click="deleteCategory(cat.id)" class="p-2 bg-primary-900 text-primary-500 rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-colors" title="Eliminar">
	                        <i class="lucide-trash-2 w-5 h-5"></i>
	                      </button>
	                    </div>
	                  </td>
	                </tr>
	              </tbody>
	            </table>
	          </div>
	          <div v-if="categories.length === 0" class="py-20 text-center text-primary-500 italic">
	            No hay categorías registradas
	          </div>
	        </div>
	      </div>

        <div class="card overflow-hidden p-0 border-primary-800">
          <div class="p-4 border-b border-primary-800 bg-primary-950 flex items-center gap-2 focus-within:border-accent-500 transition-colors">
            <svg class="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            <input 
              v-model="clientSearchQuery"
              type="text" 
              placeholder="Buscar cliente por nombre o email..."
              class="w-full bg-transparent border-none outline-none text-white placeholder-primary-500"
            />
          </div>
          <div class="overflow-x-auto">
	            <table class="w-full text-left">
	              <thead class="bg-primary-900/50 border-b border-primary-800">
	                <tr>
	                  <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase">Nombre</th>
	                  <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase">Email</th>
	                  <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase">Tipo</th>
	                  <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase text-right">Saldo / Deuda</th>
	                  <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase text-right">Acción</th>
	                </tr>
	              </thead>
	              <tbody class="divide-y divide-primary-800/50">
	                <tr v-for="user in filteredResidents" :key="user.id" class="hover:bg-primary-900/40 transition-colors">
                  <td class="px-6 py-4 font-bold text-white">{{ user.name }}</td>
                  <td class="px-6 py-4 text-primary-300">{{ user.email }}</td>
                  <td class="px-6 py-4">
                    <span :class="[
                      'px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1 border',
                      user.role === 'resident' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    ]">
                      <i :class="user.role === 'resident' ? 'lucide-home' : 'lucide-coffee'" class="w-3 h-3"></i>
                      {{ user.role === 'resident' ? 'Pensionado' : 'Cliente Normal' }}
                    </span>
                  </td>
	                  <td class="px-6 py-4 text-right">
	                    <span :class="['font-bold text-lg', user.balance < 0 ? 'text-red-400' : 'text-emerald-400']">
	                      ${{ Number(user.balance || 0).toFixed(2) }}
	                    </span>
	                    <p v-if="user.balance < 0" class="text-xs text-red-500/80 font-semibold mt-0.5">Saldo pendiente</p>
	                  </td>
	                  <td class="px-6 py-4 text-right">
	                    <div class="flex justify-end gap-2">
	                      <button @click="openEditClient(user)" class="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg hover:bg-indigo-500/20 transition-colors" title="Editar">
	                        <i class="lucide-pencil w-5 h-5"></i>
	                      </button>
	                      <button @click="deleteClient(user.id)" class="p-2 bg-primary-900 text-primary-500 rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-colors" title="Eliminar">
	                        <i class="lucide-trash-2 w-5 h-5"></i>
	                      </button>
	                    </div>
	                  </td>
	                </tr>
	              </tbody>
	            </table>
          </div>
          <div v-if="filteredResidents.length === 0" class="py-20 text-center text-primary-500 italic">
            No hay clientes encontrados
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'menus'" class="animate-fade-in">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-xl font-bold text-white">Gestión de Platos</h3>
          <button @click="openCreateMenu" class="btn-primary flex items-center gap-2">
            <i class="lucide-plus w-5 h-5"></i> Nuevo Plato
          </button>
        </div>
        
	        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
	          <div v-for="menu in menus" :key="menu.id" class="card flex items-center gap-4 bg-primary-950 border-primary-800">
	            <img :src="menu.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=200'" class="w-16 h-16 rounded-xl object-cover" />
	            <div class="flex-grow">
	              <h4 class="font-bold text-white truncate max-w-[120px]">{{ menu.title }}</h4>
	              <p class="text-xs font-bold text-primary-400 uppercase tracking-wider truncate max-w-[140px]">{{ menu.category?.name }}</p>
	              <p class="text-xl font-black text-accent-500">${{ Number(menu.price || 0).toFixed(2) }}</p>
	            </div>
            <div class="flex gap-2">
              <button @click="toggleAvailability(menu)" :class="[
                'p-2 rounded-lg transition-colors',
                menu.is_available ? 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20' : 'bg-primary-900 text-primary-500 hover:bg-red-500/10 hover:text-red-400'
              ]" title="Cambiar disponibilidad">
                <i :class="[menu.is_available ? 'lucide-check-circle' : 'lucide-x-circle', 'w-5 h-5']"></i>
              </button>
              <button @click="openEditMenu(menu)" class="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg hover:bg-indigo-500/20 transition-colors" title="Editar">
                <i class="lucide-pencil w-5 h-5"></i>
              </button>
              <button @click="deleteMenu(menu.id)" class="p-2 bg-primary-900 text-primary-500 rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-colors" title="Eliminar">
                <i class="lucide-trash-2 w-5 h-5"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'reservations'" class="animate-fade-in">
        <div class="card overflow-hidden p-0 border-primary-800">
          <table class="w-full text-left">
            <thead class="bg-primary-900/50 border-b border-primary-800">
              <tr>
                <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase">Cliente</th>
                <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase">Plato</th>
                <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase">Ubicación</th>
                <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase">Estado</th>
                <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase text-right">Acción</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-primary-800/50">
              <tr v-for="res in reservations" :key="res.id" class="hover:bg-primary-900/40 transition-colors">
                <td class="px-6 py-4">
                  <p class="font-bold text-white">{{ res.user?.name }}</p>
                </td>
                <td class="px-6 py-4 text-primary-300">{{ res.menu?.title }} <span class="font-bold text-accent-500">({{ res.portion }})</span></td>
                <td class="px-6 py-4">
                  <span :class="[
                    'px-2 py-1 rounded-md text-xs font-bold border',
                    res.location === 'Comedor' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-orange-500/10 text-accent-500 border-accent-500/20'
                  ]">{{ res.location }}</span>
                </td>
                <td class="px-6 py-4">
                  <span :class="[
                    'px-2 py-1 rounded-full text-xs font-bold border',
                    res.status === 'served' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
                  ]">{{ res.status === 'served' ? 'Servido' : 'Pendiente' }}</span>
	                </td>
	                <td class="px-6 py-4 text-right">
	                  <div class="flex justify-end gap-2">
	                    <button 
	                      v-if="res.status === 'pending'"
	                      @click="markAsServed(res)"
	                      class="text-xs font-bold text-white bg-accent-500 hover:bg-accent-600 px-3 py-1.5 rounded-lg transition-colors border border-accent-500 hover:shadow-[var(--shadow-glow)]"
	                    >
	                      Entregar
	                    </button>
	                    <button @click="deleteReservation(res.id)" class="p-2 bg-primary-900 text-primary-500 rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-colors" title="Eliminar">
	                      <i class="lucide-trash-2 w-5 h-5"></i>
	                    </button>
	                  </div>
	                </td>
	              </tr>
            </tbody>
          </table>
          <div v-if="reservations.length === 0" class="py-20 text-center text-primary-500 italic">
            No hay reservas para hoy
          </div>
        </div>
      </div>

	      <div v-if="activeTab === 'payments'" class="animate-fade-in">
	        <div class="flex justify-between items-center mb-6">
	          <h3 class="text-xl font-bold text-white">Registrar Finanza</h3>
	        </div>
	        <div class="card max-w-xl border-t-4 border-accent-500 bg-primary-950">
	          <div v-if="editingPaymentId" class="mb-4 p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 rounded-lg text-sm font-semibold">
	            Editando transacción #{{ editingPaymentId }} (solo monto/tipo/descripcion)
	          </div>
	           <form @submit.prevent="handlePayment" class="space-y-5 mt-2">
	            <div>
	              <label class="block text-sm font-semibold text-primary-300 mb-1">Seleccionar Cliente / Pensionado</label>
	              <select v-model="paymentForm.userId" class="input-field bg-primary-900 border-primary-700" required :disabled="!!editingPaymentId">
	                <option value="" disabled selected>Seleccione un usuario...</option>
	                <option v-for="u in residents" :key="u.id" :value="u.id">{{ u.name }} (Saldo Actual: ${{ Number(u.balance || 0).toFixed(2) }})</option>
	              </select>
	            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-semibold text-primary-300 mb-1">Monto ($)</label>
                <input v-model="paymentForm.amount" type="number" step="0.01" class="input-field" required placeholder="0.00" />
              </div>
              <div>
                <label class="block text-sm font-semibold text-primary-300 mb-1">Tipo de Transacción</label>
                <select v-model="paymentForm.type" class="input-field bg-primary-900 border-primary-700">
                  <option value="credit">Abono / Pago Recibido (Suma a Saldo)</option>
                  <option value="debit">Consumo / Cargo Expreso (Resta a Saldo)</option>
                </select>
              </div>
            </div>
	            <div>
	              <label class="block text-sm font-semibold text-primary-300 mb-1">Motivo / Descripción</label>
	              <input v-model="paymentForm.description" type="text" placeholder="Ej: Pago de mensualidad anticipada" class="input-field" />
	            </div>
	            <div class="flex gap-4 pt-4 border-t border-primary-800">
	              <button v-if="editingPaymentId" type="button" class="btn-secondary flex-grow" @click="cancelEditPayment">Cancelar edición</button>
	              <button type="submit" class="btn-primary flex-grow py-3 text-lg font-black">
	                {{ editingPaymentId ? 'Guardar Cambios' : 'Procesar Transacción' }}
	              </button>
	            </div>
	          </form>
	        </div>

	        <div class="card overflow-hidden p-0 border-primary-800 mt-8">
	          <table class="w-full text-left">
	            <thead class="bg-primary-900/50 border-b border-primary-800">
	              <tr>
	                <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase">Cliente</th>
	                <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase">Tipo</th>
	                <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase">Monto</th>
	                <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase">Descripción</th>
	                <th class="px-6 py-4 text-xs font-bold text-primary-400 uppercase text-right">Acción</th>
	              </tr>
	            </thead>
	            <tbody class="divide-y divide-primary-800/50">
	              <tr v-for="p in payments" :key="p.id" class="hover:bg-primary-900/40 transition-colors">
	                <td class="px-6 py-4 font-bold text-white">{{ p.user?.name }}</td>
	                <td class="px-6 py-4">
	                  <span :class="[
	                    'px-2 py-1 rounded-full text-xs font-bold border',
	                    p.type === 'credit' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'
	                  ]">
	                    {{ p.type === 'credit' ? 'Abono' : 'Consumo' }}
	                  </span>
	                </td>
	                <td class="px-6 py-4 font-black text-accent-500">${{ Number(p.amount || 0).toFixed(2) }}</td>
	                <td class="px-6 py-4 text-primary-300">{{ p.description || '—' }}</td>
	                <td class="px-6 py-4 text-right">
	                  <div class="flex justify-end gap-2">
	                    <button @click="startEditPayment(p)" class="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg hover:bg-indigo-500/20 transition-colors" title="Editar">
	                      <i class="lucide-pencil w-5 h-5"></i>
	                    </button>
	                    <button @click="deletePayment(p)" class="p-2 bg-primary-900 text-primary-500 rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-colors" title="Eliminar">
	                      <i class="lucide-trash-2 w-5 h-5"></i>
	                    </button>
	                  </div>
	                </td>
	              </tr>
	            </tbody>
	          </table>
	          <div v-if="payments.length === 0" class="py-20 text-center text-primary-500 italic">
	            No hay transacciones registradas hoy
	          </div>
	        </div>
	      </div>
    </main>

	    <!-- Modal Profesional Plato -->
	    <div v-if="showMenuModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
	      <div class="card max-w-lg w-full scale-100 transform transition-all border-accent-500/30 bg-primary-950/90 shadow-[0_0_30px_rgba(249,115,22,0.15)]">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-black text-white">{{ editingMenuId ? '✏️ Editar Plato' : '🍽️ Nuevo Plato' }}</h2>
          <button @click="showMenuModal = false" class="text-primary-400 hover:text-white transition p-1 bg-primary-900 rounded-lg hover:bg-red-500/20 hover:text-red-400"><i class="lucide-x w-6 h-6"></i></button>
        </div>
        
        <form @submit.prevent="handleCreateMenu" class="space-y-4">
          <div>
            <label class="block text-xs font-bold text-primary-400 uppercase tracking-wider mb-1">Nombre del Plato</label>
            <input v-model="menuForm.title" placeholder="Ej: Lomo Saltado Especial" class="input-field" required />
          </div>
          <div>
            <label class="block text-xs font-bold text-primary-400 uppercase tracking-wider mb-1">Descripción</label>
            <textarea v-model="menuForm.description" placeholder="Atractiva y provocativa descripción..." class="input-field h-24 resize-none" required></textarea>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-primary-400 uppercase tracking-wider mb-1">Precio ($)</label>
              <input v-model="menuForm.price" type="number" step="0.01" class="input-field" required />
            </div>
	            <div>
	              <label class="block text-xs font-bold text-primary-400 uppercase tracking-wider mb-1">Categoría</label>
	              <select v-model.number="menuForm.categoryId" class="input-field bg-primary-900 border-primary-700" required>
	                <option v-if="categories.length === 0" value="" disabled>Primero crea una categoría</option>
	                <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
	              </select>
	            </div>
	          </div>
          <div>
            <label class="block text-xs font-bold text-primary-400 uppercase tracking-wider mb-1">Imagen (URL Web)</label>
            <input v-model="menuForm.image_url" placeholder="https://ejemplo.com/foto.jpg" class="input-field" />
          </div>
          
          <div v-if="menuForm.image_url" class="w-full h-32 rounded-xl overflow-hidden mt-2 relative border border-primary-800">
             <img :src="menuForm.image_url" class="w-full h-full object-cover" />
             <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-2 pointer-events-none">
               <span class="text-white text-xs font-bold">Vista Previa</span>
             </div>
          </div>

          <div class="flex gap-4 pt-4 mt-6 border-t border-primary-800">
            <button type="button" @click="showMenuModal = false" class="btn-secondary flex-grow">Regresar</button>
            <button type="submit" class="btn-primary flex-grow text-lg shadow-[var(--shadow-glow)]">{{ editingMenuId ? 'Guardar Cambios' : 'Añadir Plato' }}</button>
          </div>
        </form>
	      </div>
	    </div>

	    <!-- Modal Profesional Categoría -->
	    <div v-if="showCategoryModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
	      <div class="card max-w-lg w-full scale-100 transform transition-all border-accent-500/30 bg-primary-950/90 shadow-[0_0_30px_rgba(249,115,22,0.15)]">
	        <div class="flex items-center justify-between mb-6">
	          <h2 class="text-2xl font-black text-white">{{ editingCategoryId ? '✏️ Editar Categoría' : '🏷️ Nueva Categoría' }}</h2>
	          <button @click="showCategoryModal = false" class="text-primary-400 hover:text-white transition p-1 bg-primary-900 rounded-lg hover:bg-red-500/20 hover:text-red-400"><i class="lucide-x w-6 h-6"></i></button>
	        </div>

	        <form @submit.prevent="handleSaveCategory" class="space-y-4">
	          <div>
	            <label class="block text-xs font-bold text-primary-400 uppercase tracking-wider mb-1">Nombre</label>
	            <input v-model="categoryForm.name" placeholder="Ej: Almuerzo" class="input-field" required />
	          </div>

	          <div class="flex gap-4 pt-4 mt-6 border-t border-primary-800">
	            <button type="button" @click="showCategoryModal = false" class="btn-secondary flex-grow">Regresar</button>
	            <button type="submit" class="btn-primary flex-grow text-lg shadow-[var(--shadow-glow)]">{{ editingCategoryId ? 'Guardar Cambios' : 'Crear Categoría' }}</button>
	          </div>
	        </form>
	      </div>
	    </div>

	    <!-- Modal Profesional Cliente -->
		    <div v-if="showClientModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
		      <div class="card max-w-lg w-full scale-100 transform transition-all border-accent-500/30 bg-primary-950/90 shadow-[0_0_30px_rgba(249,115,22,0.15)]">
	        <div class="flex items-center justify-between mb-6">
	          <h2 class="text-2xl font-black text-white">{{ editingUserId ? '✏️ Editar Cliente' : '👤 Registrar Cliente' }}</h2>
	          <button @click="showClientModal = false" class="text-primary-400 hover:text-white transition p-1 bg-primary-900 rounded-lg hover:bg-red-500/20 hover:text-red-400"><i class="lucide-x w-6 h-6"></i></button>
	        </div>
	        
	        <form @submit.prevent="handleSaveClient" class="space-y-4">
	          <div>
	            <label class="block text-xs font-bold text-primary-400 uppercase tracking-wider mb-1">Nombre Completo</label>
	            <input v-model="clientForm.name" placeholder="Ej. Juan Pérez" class="input-field" required />
	          </div>
          <div>
            <label class="block text-xs font-bold text-primary-400 uppercase tracking-wider mb-1">Correo Electrónico</label>
            <input v-model="clientForm.email" type="email" placeholder="juan@correo.com" class="input-field" required />
          </div>
          <div>
             <label class="block text-xs font-bold text-primary-400 uppercase tracking-wider mb-1">Tipo de Cliente</label>
	             <select v-model="clientForm.role" class="input-field bg-primary-900 border-primary-700 text-white font-semibold transition-colors">
	               <option value="resident" class="bg-primary-950 text-white">Pensionado (Regular / Saldo)</option>
	               <option value="client" class="bg-primary-950 text-white">Cliente Normal (Pago Instante)</option>
	             </select>
	          </div>
	          <div>
	            <label class="block text-xs font-bold text-primary-400 uppercase tracking-wider mb-1">Saldo Inicial ($)</label>
	            <input v-model.number="clientForm.balance" type="number" step="0.01" placeholder="0.00" class="input-field" />
	          </div>
	          <div v-if="!editingUserId">
	            <label class="block text-xs font-bold text-primary-400 uppercase tracking-wider mb-1">Contraseña de Ingreso</label>
	            <input v-model="clientForm.password" type="password" placeholder="Mínimo 6 caracteres" class="input-field" required />
	          </div>
          
          <div v-if="serverError" class="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-sm font-semibold italic flex items-center gap-2 mt-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> {{ serverError }}
          </div>

	          <div class="flex gap-4 pt-4 mt-6 border-t border-primary-800">
	            <button type="button" @click="showClientModal = false" class="btn-secondary flex-grow">Cancelar</button>
	            <button type="submit" class="btn-primary flex-grow text-lg shadow-[var(--shadow-glow)]" :disabled="clientLoading">
              <span v-if="clientLoading" class="flex justify-center gap-2">
                <svg class="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
	                Guardando...
	              </span>
	              <span v-else>{{ editingUserId ? 'Guardar Cambios' : 'Completar Registro' }}</span>
	            </button>
	          </div>
	        </form>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import Navbar from '../components/Navbar.vue';
import api from '../services/api';

const todayISO = () => new Date().toISOString().split('T')[0];

const activeTab = ref('clients');
const tabs = [
  { id: 'clients', label: 'Clientes', icon: 'users' },
  { id: 'categories', label: 'Categorías', icon: 'tags' },
  { id: 'menus', label: 'Platos', icon: 'utensils' },
  { id: 'reservations', label: 'Reservas', icon: 'list-checks' },
  { id: 'payments', label: 'Finanzas', icon: 'dollar-sign' }
];

const categories = ref([]);
const menus = ref([]);
const reservations = ref([]);
const payments = ref([]);
const residents = ref([]); // all non-admin users
const dailyRevenue = ref(0);
const serverError = ref(null);

const clientSearchQuery = ref('');
const filteredResidents = computed(() => {
  if (!clientSearchQuery.value) return residents.value;
  const q = clientSearchQuery.value.toLowerCase();
  return residents.value.filter(u => 
    u.name.toLowerCase().includes(q) || 
    u.email.toLowerCase().includes(q)
  );
});

// Form States
const showMenuModal = ref(false);
const editingMenuId = ref(null);
const menuForm = ref({ title: '', description: '', price: 0, categoryId: null, image_url: '', is_available: true });

const showCategoryModal = ref(false);
const editingCategoryId = ref(null);
const categoryForm = ref({ name: '' });

const showClientModal = ref(false);
const editingUserId = ref(null);
const clientLoading = ref(false);
const clientForm = ref({ name: '', email: '', password: '', role: 'client', balance: 0 });

const editingPaymentId = ref(null);
const paymentForm = ref({ userId: '', amount: 0, type: 'credit', description: '' });

const fetchData = async () => {
  try {
    const today = todayISO();
    const [catRes, menuRes, resRes, usersRes, payRes] = await Promise.all([
      api.get('/categories'),
      api.get('/menus?_expand=category'),
      api.get(`/reservations?date=${today}&_expand=user&_expand=menu`),
      api.get('/users?role_ne=admin'),
      api.get(`/payments?date=${today}&_expand=user`)
    ]);

    categories.value = catRes.data;
    menus.value = menuRes.data;
    reservations.value = resRes.data;
    residents.value = usersRes.data;
    payments.value = payRes.data;
    dailyRevenue.value = payRes.data
      .filter((p) => p.type === 'credit')
      .reduce((sum, p) => sum + Number(p.amount || 0), 0);
  } catch (err) {
    console.error('Error loading admin data:', err);
  }
};

const countMenusByCategory = (categoryId) => menus.value.filter((m) => m.categoryId === categoryId).length;

// --- Category Methods ---
const openCreateCategory = () => {
  editingCategoryId.value = null;
  categoryForm.value = { name: '' };
  showCategoryModal.value = true;
};

const openEditCategory = (cat) => {
  editingCategoryId.value = cat.id;
  categoryForm.value = { name: cat.name };
  showCategoryModal.value = true;
};

const handleSaveCategory = async () => {
  try {
    if (editingCategoryId.value) {
      await api.patch(`/categories/${editingCategoryId.value}`, { name: categoryForm.value.name });
    } else {
      await api.post('/categories', { name: categoryForm.value.name });
    }
    showCategoryModal.value = false;
    await fetchData();
  } catch (err) {
    alert(err.response?.data?.message || err.message);
  }
};

const deleteCategory = async (id) => {
  if (!confirm('¿Eliminar esta categoría?')) return;
  const used = menus.value.some((m) => m.categoryId === id);
  if (used) {
    alert('No se puede eliminar: existen platos vinculados a esta categoría.');
    return;
  }
  try {
    await api.delete(`/categories/${id}`);
    await fetchData();
  } catch (err) {
    alert(err.response?.data?.message || err.message);
  }
};

const defaultCategoryId = () => categories.value[0]?.id ?? null;

// --- Client Methods ---
const openCreateClient = () => {
  serverError.value = null;
  editingUserId.value = null;
  clientForm.value = { name: '', email: '', password: '', role: 'client', balance: 0 };
  showClientModal.value = true;
};

const openEditClient = (user) => {
  serverError.value = null;
  editingUserId.value = user.id;
  clientForm.value = {
    name: user.name,
    email: user.email,
    password: '',
    role: user.role,
    balance: Number(user.balance || 0),
  };
  showClientModal.value = true;
};

const handleSaveClient = async () => {
  clientLoading.value = true;
  serverError.value = null;
  try {
    if (editingUserId.value) {
      await api.patch(`/users/${editingUserId.value}`, {
        name: clientForm.value.name,
        email: clientForm.value.email,
        role: clientForm.value.role,
        balance: Number(clientForm.value.balance || 0),
      });
    } else {
      await api.post('/register', {
        ...clientForm.value,
        balance: Number(clientForm.value.balance || 0),
      });
    }
    showClientModal.value = false;
    editingUserId.value = null;
    await fetchData();
  } catch (err) { 
    serverError.value = err.response?.data?.message || 'Error registrando cliente. Verifica los datos.';
  } finally {
    clientLoading.value = false;
  }
};

const deleteClient = async (id) => {
  if (!confirm('¿Eliminar este cliente?')) return;
  try {
    const [resCheck, payCheck] = await Promise.all([
      api.get(`/reservations?userId=${id}`),
      api.get(`/payments?userId=${id}`),
    ]);
    if (resCheck.data.length > 0 || payCheck.data.length > 0) {
      alert('No se puede eliminar: el cliente tiene reservas o transacciones vinculadas.');
      return;
    }
    await api.delete(`/users/${id}`);
    await fetchData();
  } catch (err) {
    alert(err.response?.data?.message || err.message);
  }
};

// --- Menu Methods ---
const openCreateMenu = () => {
  editingMenuId.value = null;
  menuForm.value = { title: '', description: '', price: 0, categoryId: defaultCategoryId(), image_url: '', is_available: true };
  showMenuModal.value = true;
};

const openEditMenu = (menu) => {
  editingMenuId.value = menu.id;
  menuForm.value = { 
    title: menu.title, 
    description: menu.description, 
    price: Number(menu.price || 0),
    categoryId: menu.categoryId ?? defaultCategoryId(),
    image_url: menu.image_url,
    is_available: !!menu.is_available,
  };
  showMenuModal.value = true;
};

const handleCreateMenu = async () => {
  try {
    const payload = {
      ...menuForm.value,
      price: Number(menuForm.value.price || 0),
      categoryId: Number(menuForm.value.categoryId),
      is_available: !!menuForm.value.is_available,
    };

    if (editingMenuId.value) {
      await api.patch(`/menus/${editingMenuId.value}`, payload);
    } else {
      await api.post('/menus', payload);
    }
    showMenuModal.value = false;
    await fetchData();
  } catch (err) { 
    alert(err.response?.data?.message || err.message); 
  }
};

const toggleAvailability = async (menu) => {
  try {
    await api.patch(`/menus/${menu.id}`, { is_available: !menu.is_available });
    await fetchData();
  } catch (err) {
    alert(err.response?.data?.message || err.message);
  }
};

const deleteMenu = async (id) => {
  if (!confirm('¿Estás seguro de eliminar este plato definitivamente?')) return;
  try {
    const linked = await api.get(`/reservations?menuId=${id}`);
    if (linked.data.length > 0) {
      alert('No se puede eliminar: existen reservas vinculadas a este plato.');
      return;
    }
    await api.delete(`/menus/${id}`);
    await fetchData();
  } catch (err) {
    alert(err.response?.data?.message || err.message);
  }
};

// --- Reservation Methods ---
const markAsServed = async (res) => {
  try {
    await api.patch(`/reservations/${res.id}`, { status: 'served' });
    await fetchData();
  } catch (err) {
    alert(err.response?.data?.message || err.message);
  }
};

const deleteReservation = async (id) => {
  if (!confirm('¿Eliminar esta reserva?')) return;
  try {
    await api.delete(`/reservations/${id}`);
    await fetchData();
  } catch (err) {
    alert(err.response?.data?.message || err.message);
  }
};

// --- Payment Methods ---
const startEditPayment = (payment) => {
  editingPaymentId.value = payment.id;
  paymentForm.value = {
    userId: payment.userId,
    amount: Number(payment.amount || 0),
    type: payment.type,
    description: payment.description || '',
  };
  activeTab.value = 'payments';
};

const cancelEditPayment = () => {
  editingPaymentId.value = null;
  paymentForm.value = { userId: '', amount: 0, type: 'credit', description: '' };
};

const handlePayment = async () => {
  try {
    const amount = Number(paymentForm.value.amount || 0);
    const userId = Number(paymentForm.value.userId);
    if (!userId || !Number.isFinite(amount) || amount <= 0) {
      throw new Error('Verifica usuario y monto');
    }

    if (editingPaymentId.value) {
      const oldPayRes = await api.get(`/payments/${editingPaymentId.value}`);
      const oldPay = oldPayRes.data;
      const oldDelta = oldPay.type === 'credit' ? Number(oldPay.amount || 0) : -Number(oldPay.amount || 0);
      const newDelta = paymentForm.value.type === 'credit' ? amount : -amount;
      const diff = newDelta - oldDelta;

      if (diff !== 0) {
        const userRes = await api.get(`/users/${oldPay.userId}`);
        const user = userRes.data;
        await api.patch(`/users/${user.id}`, { balance: Number(user.balance || 0) + diff });
      }

      await api.patch(`/payments/${editingPaymentId.value}`, {
        amount,
        type: paymentForm.value.type,
        description: paymentForm.value.description,
      });

      cancelEditPayment();
      await fetchData();
      return;
    }

    const userRes = await api.get(`/users/${userId}`);
    const user = userRes.data;
    const delta = paymentForm.value.type === 'credit' ? amount : -amount;

    await api.post('/payments', {
      userId,
      amount,
      type: paymentForm.value.type,
      description: paymentForm.value.description,
      date: todayISO(),
    });

    await api.patch(`/users/${user.id}`, { balance: Number(user.balance || 0) + delta });
    paymentForm.value = { userId: '', amount: 0, type: 'credit', description: '' };
    await fetchData();
  } catch (err) {
    alert(err.response?.data?.message || err.message);
  }
};

const deletePayment = async (payment) => {
  if (!confirm('¿Eliminar esta transacción?')) return;
  try {
    const delta = payment.type === 'credit' ? Number(payment.amount || 0) : -Number(payment.amount || 0);
    const userRes = await api.get(`/users/${payment.userId}`);
    const user = userRes.data;
    await api.patch(`/users/${user.id}`, { balance: Number(user.balance || 0) - delta });
    await api.delete(`/payments/${payment.id}`);
    await fetchData();
  } catch (err) {
    alert(err.response?.data?.message || err.message);
  }
};

onMounted(fetchData);
</script>
