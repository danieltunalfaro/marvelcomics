import { createRouter, createWebHistory } from 'vue-router';
import InicioView from '../views/InicioView.vue';
import CatalogoView from '../views/CatalogoView.vue';
import CaracteristicasView from '../views/CaracteristicasView.vue';
import MultimediaView from '../views/MultimediaView.vue';
import InfluencersView from '../views/InfluencersView.vue';
import SoporteView from '../views/SoporteView.vue';
import TiendaView from '../views/TiendaView.vue';
import CalendarioView from '../views/CalendarioView.vue';
import CarritoView from '../views/CarritoView.vue';
import InicioSesionView from '../views/InicioSesionView.vue';
const routes = [
    { path: '/', name: 'inicio', component: InicioView },
    { path: '/catalogo', name: 'catalogo', component: CatalogoView },
    { path: '/caracteristicas', name: 'caracteristicas', component: CaracteristicasView },
    { path: '/multimedia', name: 'multimedia', component: MultimediaView },
    { path: '/influencers', name: 'influencers', component: InfluencersView },
    { path: '/soporte', name: 'soporte', component: SoporteView },
    { path: '/tienda', name: 'tienda', component: TiendaView },
    { path: '/calendario', name: 'calendario', component: CalendarioView },
    { path: '/carrito', name: 'carrito', component: CarritoView },
    { path: '/login', name: 'login', component: InicioSesionView }
];
const router = createRouter({
    history: createWebHistory(),
    routes
});
export default router;
