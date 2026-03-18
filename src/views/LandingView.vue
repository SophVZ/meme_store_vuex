<template>
    <header>
        <nav class="navbar navbar-expand-sm navbar--verde sticky-top">
            <div class="container-fluid">
                <router-link to="/" class="navbar-brand"> Meme Store </router-link>
                <button class="navbar-toggler ms-auto" type="button" @click="navbarColapsado=!navbarColapsado">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" :class="{'show':navbarColapsado}" id="navbarDropdown">
                    <ul class="navbar-nav">
                        <li class="nav-item">
                            <a class="nav-link" @click.prevent="filtrar('todos')">Home </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" @click.prevent="filtrar('dogos')">Dogos </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" @click.prevent="filtrar('gatos')">Michis </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" @click.prevent="filtrar('birbs')">Birbs </a>
                        </li>
                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="#" role="button" @click.prevent="menuAbierto=!menuAbierto">
                            Otros
                            </a>
                                <ul class="dropdown-menu px-1" :class="{'show':menuAbierto}">
                                    <li><a class="dropdown-item ps-1 " @click.prevent="filtrar('shrimp')">Shrimp</a></li>
                                    <li><a class="dropdown-item ps-1 " @click.prevent="filtrar('seadoggo')">Sea doggo</a></li>
                                    <li><a class="dropdown-item ps-1 " @click.prevent="filtrar('shrek')">Shrek</a></li>
                            </ul>
                        </li>
                    </ul>
                </div>
                <div>
                    <LoginButton/>
                    <router-link to="/carrito" class="btn btn-success ms-2 ancho-btn">
                        <img src="/assets/IMG/cart.svg" alt="carrito" width="30" height="24" class="d-inline-block align-text-top">
                        Carrito <span>&nbsp;</span><span>{{ itemsCarrito }}</span>
                    </router-link>
                </div>
            </div>
        </nav>
    </header>
    <main class="flex-grow-1 border-bottom mx-1">
        <div class="row g-4 p-4 contenedor-columna" id="contenedor-productos">
            <div v-for="producto in productosFiltrados" :key="producto.id" class="col-12 producto-item d-flex justify-content-center">
                <div class="card flex-grow-1 flex-sm-grow-0 shadow px-3 py-4 p-sm-3 tarjeta" >
                    <div class="mx-2 contenedor-imagen">
                        <img :src="producto.imagen" :alt="producto.nombre" class="tarjeta__imagen mx-auto border">
                    </div>
                    <div class="card-body d-flex flex-column p-0">
                        <h5 class="card-title pt-3">{{ producto.nombre }}</h5>
                        <p class="card-text text-mutted mb-4">$ {{ producto.precio }}</p>
                        <button @click="agregarCarrito(producto)" class="btn btn-success my-2 mt-auto btn-comprar">Comprar</button>
                        <router-link :to="'/detalles/' + producto.id" class="btn btn-outline-success btn-detalle">Detalles</router-link>
                    </div>
                </div>
            </div>
        </div>
    <!--ancla-->
        <a @click.prevent="irArriba" href="#" id="scrollToTop" class="p-1 m-3 opacity-50 float-end boton-arriba">
        <img src="assets/IMG/arrow-up-circle.svg" alt="flecha_top" width="30" height="30" class="img-fluid">
        </a>
    </main>

    <div v-if="memeRegalo" class="modal fade" id="meme-modal" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">¡Meme de regalo! ¿lo quieres?</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="close"></button>
                </div>
                <div class="modal-body text-center">
                    <img :src="memeRegalo.url" alt="Cargando meme..." class="img-fluid rounded shadow-sm">
                    <p class="mt-2 fw-bold">{{ memeRegalo.title }}</p>
                </div>
                <div class="modal-footer">
                    <button @click="reclamarRegalo" class="btn btn-success my-2 mt-auto">¡Lo quiero!</button>
                    <button type="button" class="btn btn-danger my-2 mt-auto" data-bs-dismiss="modal">Rechazar</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
    import axios from 'axios';
    import { carritoUtils } from '@/utils/carrito';
    import { Modal } from 'bootstrap';
    import LoginButton from '@/components/LoginButton.vue' 

    export default{
        name:"LandingView",
        components: {
            LoginButton
        },
        data(){
            return{
                categoriaActual:'todos',
                productos:[],
                itemsCarrito:0,
                memeRegalo:null,
                menuAbierto: false,
                navbarColapsado: false,
            }
        },
        async mounted(){
            await this.cargarProductos();
            this.actualizarContador();            
            if (!localStorage.getItem('vistoMeme')){
                this.obtenerRegalo()
            }
        },
        methods:{
            async cargarProductos(){
                try{
                    const response=await axios.get('/data/productos.json');
                    this.productos=response.data;
                } catch(error){
                    console.error("Error al cargar productos.json: ", error)
                }
            },
            async obtenerRegalo(){
                try {
                    const res=await axios.get('https://meme-api.com/gimme');
                    this.memeRegalo=res.data;
                    this.$nextTick(()=>{
                        const modalEl=document.getElementById('meme-modal');
                        if (modalEl){
                            modalEl.removeAttribute('aria-hidden')
                            const modal=new Modal(modalEl);
                            modal.show();
                        }                        
                    })
                } catch (e){console.error("Sin regalo hoy: ", e);}
            },
            reclamarRegalo(){
                if (document.activeElement){
                    document.activeElement.blur();
                }
                carritoUtils.agregar({
                    id: 'regalo-'+Date.now(),
                    nombre: `Regalo: ${this.memeRegalo.title}`,
                    precio:0,
                    imagen: this.memeRegalo.url
                });
                localStorage.setItem('vistoMeme', 'true');
                this.actualizarContador();
                const modalInstance=Modal.getInstance(document.getElementById('meme-modal'));
                modalInstance.hide();
            },
            filtrar(categoria){
                this.categoriaActual=categoria;
                this.menuAbierto=false;
                this.navbarColapsado=false;
            },
            agregarCarrito(producto){
                carritoUtils.agregar(producto);
                this.actualizarContador()
            },
            actualizarContador(){
                this.itemsCarrito=carritoUtils.contarTotal()
            },
            irArriba(){
                window.scrollTo({top:0, behavior:'smooth'})
            }
        },
        computed:{
            productosFiltrados(){
                let lista=this.categoriaActual==='todos'?[...this.productos]:this.productos.filter(p=>p.categoria===this.categoriaActual);
                return lista.sort((a,b)=>a.nombre.localeCompare(b.nombre))
            }
        }
    }
</script>