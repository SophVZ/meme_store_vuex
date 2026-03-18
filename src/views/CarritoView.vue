<template>
    <header>
        <nav class="navbar justify-content-center navbar--verde sticky-top py-2">
            <div class="container-fluid d-flex justify-content-between align-items-center">
                <router-link class="navbar-brand m-0" to="/"> Meme Store </router-link>
                <p class="h5 flex-grow-1 fw-bold d-none d-sm-block text-center m-0">Carrito de compras</p>
                <LoginButton/>
                <button class="btn btn-primary d-flex align-items-center gap-2" @click="vaciarCarrito">
                    <span>¡Vaciar carrito!</span>
                    <span>&nbsp;</span>
                    <img src="/assets/IMG/cart.svg" alt="carrito" width="30" height="24" class="d-inline-block align-text-top d-none d-lg-inline">
                </button>
            </div>
        </nav>
    </header>
    <main class="flex-grow-1 border-bottom mx-1">
        <div class="container-fluid d-flex flex-wrap align-items-center justify-content-center">
            <div class="container my-5 p-3 border rounded shadow text-center">
                <div id="detalles-carro" class="table-responsive">
                    <p v-if="Object.keys(carro).length===0"> El carrito está vacío.</p>
                    <table v-else class="table table-striped align-middle">
                        <thead>
                            <tr>
                                <th>Item</th>
                                <th>Precio</th>
                                <th>Cantidad</th>
                                <th>Subtotal</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(producto, id) in carro" :key="id">
                                <td>{{ producto.nombre }}</td>
                                <td>{{ producto.precio }}</td>
                                <td>
                                    <div class="btn-group btn-group-sm">
                                        <button class="btn btn-outline-dark btn-cantidad" @click="restar(id)">-</button>
                                        <p class="mx-3 my-auto">{{producto.quantity}}</p>
                                        <button class="btn btn-outline-dark btn-cantidad" @click="sumar(id)">+</button>
                                    </div> 
                                </td>
                                <td>$ {{ producto.precio*producto.quantity }}</td>
                                <td>
                                    <button class="btn btn-danger btn-sm" @click="eliminarCarrito(id)">
                                        <i class="bi bi-trash"></i>Eliminar
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div v-show="Object.keys(carro).length>0" id="resumen-carrito" class="mt-4">
                    <h5 class="fw-normal">Cantidad: {{ totalItems }} items</h5>
                    <h4>Total: ${{totalCarrito}}</h4>
                    <button @click="finalizarCompra" class="btn btn-success m-2">Finalizar compra</button>
                </div>
                <div>
                    <router-link to="/" class="btn btn-outline-success px-5">Volver</router-link>
                </div>
            </div>
            
            <a @click.prevent="irArriba" href="#" id="scrollToTop" class="p-1 m-3 opacity-50 float-end boton-arriba">
            <img src="/assets/IMG/arrow-up-circle.svg" alt="flecha_top" width="30" height="30" class="img-fluid">
            </a>
        </div>
    </main>
</template>

<script>
    import { carritoUtils } from '@/utils/carrito';
    import LoginButton from '@/components/LoginButton.vue'; 

    export default{
        name: 'CarritoView',
        components: {
            LoginButton
        },
        data(){
            return {
                carro: carritoUtils.obtener()
            }
        },
        computed: {
            totalItems(){
                return Object.values(this.carro).reduce((acc,producto)=>acc+producto.quantity,0)
            },
            totalCarrito(){
                return Object.values(this.carro).reduce((acc,producto)=>acc+(producto.precio*producto.quantity),0)
            }
        },
        methods:{
            guardarYRefrescar(){
                carritoUtils.guardar(this.carro);
                this.carro={...this.carro}
            },
            sumar(id){
                this.carro[id].quantity++;
                this.guardarYRefrescar();
            },
            restar(id){
                if(this.carro[id].quantity>1){
                    this.carro[id].quantity--
                }else{
                    delete this.carro[id]
                }
                this.guardarYRefrescar();
            },
            eliminarCarrito(id){
                delete this.carro[id];
                this.guardarYRefrescar();
            },
            vaciarCarrito(){
                if (confirm("¿En verdad quieres vaciar tu carrito?")){
                    this.carro={};
                    this.guardarYRefrescar();
                }
            },
            finalizarCompra(){
                alert("¡Buuu, no funcionó!, es solo una web de practica.");
                this.carro={};
                this.guardarYRefrescar();
            },
            irArriba(){
                window.scrollTo({top:0, behavior:'smooth'})
            }
        }
    }
</script>