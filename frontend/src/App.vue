<template>
  <div class="min-h-screen bg-black text-white relative overflow-x-hidden selection:bg-accent-500 selection:text-white">
    <router-view />
  </div>
</template>

<script setup>
// Main App entry
</script>

<style>
/* Transitions for page changes */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
