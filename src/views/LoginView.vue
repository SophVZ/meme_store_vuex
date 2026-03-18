<template>
        <header>
        <nav class="navbar navbar--verde sticky-top">
            <div class="container-fluid">
                <router-link class="navbar-brand" to="/"> Meme Store </router-link>
                <p class="text-center fw-bold fs-4 m-auto d-none d-md-block">Login</p>
                <router-link class="btn btn-success ms-2 ancho-btn" to="/carrito">
                        <img src="/assets/IMG/cart.svg" alt="carrito" width="30" height="24" class="d-inline-block align-text-top">
                        Carrito <span>&nbsp;</span><span>{{ totalItems }}</span>
                </router-link>
            </div>
        </nav>                                          
    </header>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-5 card p-4 shadow-sm">
        <h2 class="text-center mb-4">{{ esRegistro ? 'Crear Cuenta' : 'Iniciar Sesión' }}</h2>
        
        <form @submit.prevent="procesarFormulario">
          <div class="mb-3">
            <label class="form-label">Correo electrónico</label>
            <input v-model="email" type="email" class="form-control" placeholder="ejemplo@correo.com" required>
          </div>
          
          <div class="mb-3">
            <label class="form-label">Contraseña</label>
            <input v-model="password" type="password" class="form-control" placeholder="Mínimo 6 caracteres" required>
          </div>

          <button type="submit" class="btn btn-success w-100 mb-3">
            {{ esRegistro ? 'Registrarme' : 'Entrar' }}
          </button>
          
          <p class="text-center small">
            {{ esRegistro ? '¿Ya tienes cuenta?' : '¿No tienes cuenta?' }}
            <a href="#" @click.prevent="esRegistro = !esRegistro" class="text-success">
              {{ esRegistro ? 'Inicia sesión aquí' : 'Regístrate aquí' }}
            </a>
          </p>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      email: '',
      password: '',
      esRegistro: false
    }
  },
  methods: {
    async procesarFormulario() {
      try {
        const accion = this.esRegistro ? 'registrarUsuario' : 'login';
        await this.$store.dispatch(accion, { email: this.email, password: this.password });
        
        alert(this.esRegistro ? "¡Cuenta creada con éxito!" : "¡Bienvenido/a de nuevo!");
        this.$router.push('/'); // Al terminar, vamos al Home
      } catch (error) {
        alert("Error: Datos inválidos o usuario ya existe.");
      }
    }
  }
}
</script>
