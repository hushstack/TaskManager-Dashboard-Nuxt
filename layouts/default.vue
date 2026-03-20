<script setup lang="ts">
// Components are auto-imported in Nuxt 3
</script>

<template>
  <div class="min-h-screen bg-slate-50 flex">
    <LayoutSidebar />
    
    <div class="flex-1 flex flex-col transition-all duration-300">
      <!-- We need to adjust margin based on sidebar state, but for simplicity we'll use a fixed margin or dynamic class -->
      <div class="ml-64 transition-all duration-300">
        <LayoutHeader />
        
        <main class="p-8">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Handle sidebar collapse margin adjustment */
aside.w-20 + div .ml-64 {
  margin-left: 5rem;
}
</style>
