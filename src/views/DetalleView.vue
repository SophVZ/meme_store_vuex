<template>
    <header>
        <nav class="navbar navbar--verde sticky-top">
            <div class="container-fluid">
                <router-link class="navbar-brand" to="/"> Meme Store </router-link>
                <p class="text-center fw-bold fs-4 m-auto d-none d-md-block">{{ producto?.nombre }}</p>
                <LoginButton/>
                <router-link class="btn btn-success ms-2 ancho-btn" to="/carrito">
                        <img src="/assets/IMG/cart.svg" alt="carrito" width="30" height="24" class="d-inline-block align-text-top">
                        Carrito <span>&nbsp;</span><span>{{ totalItems }}</span>
                </router-link>
            </div>
        </nav>                                          
    </header>
    <main class="flex-grow-1 border-bottom mx-1">
        <div v-if="producto" class="container py-md-5 producto">
            <h2 class="text-center fw-bold fs-3 my-3 d-block d-md-none ">{{ producto.nombre }}</h2>
            <div class="row p-3 border rounded shadow mx-1 py-md-3 justify-content-center">
                <div class="col-12 col-md-6 align-self-center mb-3 mb-md-0">
                    <img :src="producto.imagen" :alt="producto.nombre" class="producto__imagen w-100 d-block mx-auto py-2">
                </div>
                <div class="col-12 col-md-6">
                    <div class="p-0 p-2 d-flex flex-column">
                        <div class="flex-grow-1">
                            <p class="h5 mb-2 fw-bold">Descripción:</p>
                            <p class="u-texto-justificado" v-html="producto.detalles"></p>
                        </div>
                        <div>
                            <p class="h4 text-mutted pb-2">$ {{ producto.precio }}</p>
                            <button @click="agregarCarrito" class="btn btn-success w-100 mb-1">Comprar</button>
                            <router-link to="/" class="btn btn-outline-success w-100">Volver</router-link>
                        </div>
                    </div>                    
                </div>
            </div>
        </div>
        <div v-else class="container py-5 text-center">
            <div class="spinner-border text-success" role="status"></div>
            <p>Cargando...</p>                        
        </div>
    </main>                              
</template>

<script>
    import axios from 'axios';
    import { carritoUtils } from '@/utils/carrito';
    import LoginButton from '@/components/LoginButton.vue'; 

    export default{
        name:"DetalleView",
        components: {
            LoginButton
        },

        props:['id'],
        data(){
            return{
                producto: null,
                totalItems:0
            }
        },
        async mounted(){
            await this.cargarProducto();
            this.actualizarContador();
        },
        methods:{
            async cargarProducto(){
                try{
                    const response=await axios.get('/data/productos.json');
                    const lista=response.data;
                    this.producto=lista.find(p=>p.id==this.id);
                } catch(error){
                    console.error("Error al cargar detalles: ", error)
                }
            },
            agregarCarrito(){
                if (this.producto){
                    carritoUtils.agregar(this.producto);
                    this.actualizarContador();
                }
            },
            actualizarContador(){
                this.totalItems=carritoUtils.contarTotal()
            }
        }
    }
</script>