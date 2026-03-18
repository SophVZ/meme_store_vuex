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
        <div class="d-flex flex-column align-items-center pt-4">
            <img src="/assets/IMG/descarga.jpeg" alt="gato" class="d-block mx-auto">
            <div class="d-inline-block justify-content-center contenedor border border-dark rounded mt-3 pt-3 px-4">
                <p>Pues ni yo se la verdad...</p>
            </div>
        </div>
    </main>
</template>

<script>
    import { mapGetters } from 'vuex'; 
    import LoginButton from '@/components/LoginButton.vue' 

    export default {
        name: 'NosotrosView',
        components: {
            LoginButton
        },
        computed: {
            ...mapGetters(['totalItems'])
        },
        mounted() {
            this.irArriba();
        },
        methods: {
            irArriba() {
                window.scrollTo({ top: 0, behavior: 'instant' })
            }
        }
    }
</script>

