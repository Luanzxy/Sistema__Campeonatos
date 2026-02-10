<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const showNav = computed(() => route.meta.showNav !== false)

const pageTitle = computed(() => route.meta.title || '')
</script>

<template>
  <div class="app-shell">
    <header class="site-header" :class="{ 'site-header--centered': !showNav }">
      <div class="logo">
        <img src="@/assets/image 4.png" class="logo-mark" alt="Globo">
      </div>

      <nav v-if="showNav" class="nav-links" aria-label="Navegação Principal">
        <RouterLink to="/">Início</RouterLink>
        <RouterLink to="/campeonato">Campeonato</RouterLink>
        <RouterLink to="/sobre">Sobre nós</RouterLink>
        <RouterLink to="/contato">Contato</RouterLink>
      </nav>

      <div v-else class="header-title" aria-live="polite">
        {{ pageTitle }}
      </div>
    </header>

    <main class="page-content">
      <RouterView v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </RouterView>
    </main>

    <footer class="site-footer">
      <p>&copy; IFRN CNAT/DIATINF 2025.2 - Sistema de Campeonatos</p>
    </footer>
  </div>
</template>

<style>
/* Configurações Globais */
:root {
  --primary-color: #1f78c8;
  --secondary-color: #caa72b;
  --bg-dark: #232323;
  --bg-light: #e7e8ea;
  --text-main: #1d1d1d;
  --text-white: #fdfdfd;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Segoe UI', system-ui, sans-serif;
  background-color: var(--bg-dark);
  color: var(--text-main);
  min-height: 100vh;
}

/* Layout Estrutural */
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.site-header {
  background: var(--primary-color);
  color: var(--text-white);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  z-index: 10;
}

.site-header--centered {
  justify-content: center;
  gap: 1.5rem;
}

.logo-mark {
  height: 45px;
  width: auto;
  display: block;
  transition: transform 0.3s ease;
}

.logo-mark:hover {
  transform: scale(1.05);
}

/* Navegação e Links */
.nav-links {
  display: flex;
  gap: 2rem;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.nav-links a {
  text-decoration: none;
  color: var(--text-white);
  opacity: 0.8;
  transition: opacity 0.3s;
  padding-bottom: 4px;
}

.nav-links a:hover {
  opacity: 1;
}

.nav-links a.router-link-active {
  opacity: 1;
  border-bottom: 2px solid var(--secondary-color); 
}

.header-title {
  font-size: 1.2rem;
  font-weight: bold;
}

/* Conteúdo Principal */
.page-content {
  flex: 1;
  background: var(--bg-light);
  padding: 2rem;
}

/* Footer */
.site-footer {
  background: var(--primary-color);
  color: var(--text-white);
  text-align: center;
  padding: 1rem;
  font-size: 0.75rem;
  letter-spacing: 0.1em;
}


/* Mobile */
@media (max-width: 768px) {
  .site-header {
    flex-direction: column;
    padding: 1.5rem;
    gap: 1rem;
  }
  
  .nav-links {
    gap: 1rem;
    font-size: 0.75rem;
  }

  .logo-mark {
    height: 35px; /* Um pouco menor no mobile */
  }
}
</style>