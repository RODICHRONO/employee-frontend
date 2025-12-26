import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router'

import Home from './pages/app/home/home.vue'
import { routesAlias } from './routealias'
import AppLayout from './layouts/app.layout.vue'
import HomeRessourceHumaine from "./pages/app/ressourceshumaines/home-ressource-humaine.vue"
import Parametrages from './pages/app/parametrages/parametrages.vue'

const routes = [
    { 
        path: routesAlias.home, 
        component: AppLayout,
        children: [
            {
                path: "",
                component: Home
            },
            {
                path: routesAlias.personels.home,
                component: HomeRessourceHumaine
            },
            {
                path: routesAlias.parametres.home,
                component: Parametrages
            }
        ]
    },
    {
        path: routesAlias.administration.home,
        component: AppLayout
    }
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})