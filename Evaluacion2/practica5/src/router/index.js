import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/HomeView.vue'
import Consultas from '../views/ConsultasView.vue'
import Transacciones from '../views/TransaccionesView.vue'

const routes = [
    {
      path: '/', name: 'Home', component: Home,
    },
    {path: '/consultas',name: 'Consultas',component: Consultas    
    },
    {path: '/transacciones',name: 'Transacciones',component: Transacciones
    },
  ]

//pag 78
export default createRouter({
  history: createWebHistory(),
  routes
})
