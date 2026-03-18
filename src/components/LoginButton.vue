<template>
    <div class="d-flex align-items-center">
        <!-- Si hay usuario en la Store, muestra su correo y botón de Salir -->
        <div v-if="user" class="d-flex align-items-center">
            <span class="text-muted me-2 small">Hola, {{ user.email }}</span>
            <button @click="cerrarSesion" class="btn btn-outline-danger btn-sm">Salir</button>
        </div>
        <router-link v-else to="/login" class="btn btn-primary btn-sm">
        Ingresar
        </router-link>
    </div>
</template>

<script>
    export default {
    computed: {
        user() {
        return this.$store.state.usuario;
        }
    },
    methods: {
        cerrarSesion() {
        this.$store.dispatch('logout'); 
        this.$router.push('/');
        }
    }
    }
</script>
