import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CampeonatoView from '../views/CampeonatoView.vue'
import SobreView from '../views/SobreView.vue'
import ContatoView from '../views/ContatoView.vue'
import TabelaView from '../views/TabelaView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Inicio' },
    },
    {
      path: '/campeonato',
      name: 'campeonato',
      component: CampeonatoView,
      meta: { title: 'Campeonato' },
    },
    {
      path: '/sobre',
      name: 'sobre',
      component: SobreView,
      meta: { title: 'Sobre nós' },
    },
    {
      path: '/contato',
      name: 'contato',
      component: ContatoView,
      meta: { title: 'Contato' },
    },
    {
      path: '/tabela',
      name: 'tabela',
      component: TabelaView,
      meta: { title: 'Tabela', showNav: false },
    },
  ],
})

export default router
