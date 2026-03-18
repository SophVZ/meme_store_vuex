import { createRouter, createWebHistory } from "vue-router";
import LandingView from "@/views/LandingView.vue";
import DetalleView from "@/views/DetalleView.vue";
import CarritoView from "@/views/CarritoView.vue";
import NosotrosView from "@/views/NosotrosView.vue";
import PreguntasView from "@/views/PreguntasView.vue";
import LoginView from "@/views/LoginView.vue";

const routes=[
    {path: '/', nombre:'home', component:LandingView},
    {path:'/detalles/:id', name:'detalle', component:DetalleView, props:true},
    {path:'/carrito', name:'carrito', component: CarritoView},
    {path:'/sobre-nosotros', name:'nosotros', component: NosotrosView},
    {path:'/preguntas-frecuentes', name:'preguntas', component:PreguntasView},
    {path: '/login', name:'login', component: LoginView}
]

const router=createRouter({
    history:createWebHistory(process.env.BASE_URL),
    routes
})

export default router