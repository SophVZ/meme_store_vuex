<template>
  <nav>
    <router-link to="/">Home</router-link> |
    <router-link to="/about">About</router-link>
  </nav>
  <router-view/>
</template>

<script>
export default {
  name: 'App',
  // Si tienes data, va aquí arriba
  data() {
    return {
      // tus variables locales
    }
  }, // <--- No olvides esta coma si tienes data

mounted() {
  console.log("App montada");
  // LLAMA A ESTA LÍNEA PARA LLENAR FIREBASE:
  this.$store.dispatch('subirJsonAFirebase');
  
  // LLAMA A ESTA PARA TRAERLOS A LA WEB:
  this.$store.dispatch('cargarProductos');
}, // <--- Asegúrate de que esta coma exista si sigue otra propiedad abajo

  computed: {
    misProductos() {
      return this.$store.state.productos;
    }
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

nav {
  padding: 30px;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
}

nav a.router-link-exact-active {
  color: #42b983;
}
</style>
