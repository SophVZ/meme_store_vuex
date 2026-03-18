<template>
    <header>
        <nav class="navbar navbar--verde sticky-top">
            <div class="container-fluid">
                <router-link class="navbar-brand" to="/"> Meme Store </router-link>
                <p class="text-center fw-bold fs-4 m-auto d-none d-md-block">Sobre Nosotros</p>
                <LoginButton/>
                <router-link class="btn btn-success ms-2 ancho-btn" to="/carrito">
                        <img src="/assets/IMG/cart.svg" alt="carrito" width="30" height="24" class="d-inline-block align-text-top">
                        Carrito <span>&nbsp;</span><span>{{ totalItems }}</span>
                </router-link>
            </div>
        </nav>                                          
    </header>
    <main class="flex-grow-1 border-bottom mx-1">
        <div class="pt-4">
            <img src="/assets/IMG/descarga.jpeg" alt="gato" class="d-block mx-auto">
            <div class="contenedor">
                <p>Pues ni yo se la verdad...</p>
            </div>
        </div>
    </main>
</template>

<script>
    import { carritoUtils } from '@/utils/carrito';
    import LoginButton from '@/components/LoginButton.vue' 

    export default{
        name:'NosotrosView',
        components: {
            LoginButton
        },
        data(){
            return{
                totalItems:0
            }
        },
        mounted(){
            this.actualizarContador();
            this.irArriba();
        },
        methods:{
            actualizarContador(){
                this.totalItems=carritoUtils.contarTotal()
            },
            irArriba(){
                window.scrollTo({top: 0, behavior:'instant'})
            }
        }
    }
</script>

<style scoped>
.contenedor{
    border: 1px solid black;
    width: 50%;
    height: 35px;
    justify-self: center;
    align-items: center;
    display: flex;
    justify-content: center;
    border-radius: 5px;
    padding: 20px;
    margin: 20px;
}
</style>