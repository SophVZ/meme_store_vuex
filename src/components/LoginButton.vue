<template>
  <div class="d-flex align-items-center">
    <div v-if="usuario" class="d-flex align-items-center">
      <span class="text-dark me-2 small fw-bold d-none d-sm-inline">
        {{ usuario.email }}
      </span>
      <button @click="cerrarSesion" class="btn btn-outline-danger btn-sm">
        <i class="bi bi-box-arrow-right"></i> 
        <span class="d-none d-md-inline ms-1">Salir</span> 
      </button>
    </div>
    <router-link v-else to="/login" class="btn btn-primary btn-sm d-flex align-items-center">
      <i class="bi bi-person-circle d-inline d-sm-none fs-5"></i>
      <span class="d-none d-sm-inline">Ingresar</span>
    </router-link>
  </div>
</template>


<script>
import { mapState, mapActions } from 'vuex';

export default {
  name: 'LoginButton',
  computed: {
    ...mapState(['usuario'])
  },
  methods: {
    ...mapActions(['logout']),
    async cerrarSesion() {
      try {
        await this.logout();
        if (this.$route.path !== '/') {
          this.$router.push('/');
        }
      } catch (error) {
        console.error("Error al cerrar sesión:", error);
      }
    }
  }
}
</script>
