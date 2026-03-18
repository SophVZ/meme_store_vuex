<template>
  <div id="app" class="d-flex flex-column min-vh-100">
      <router-view/>
      <FooterComponent/>
  </div>
</template>

<script>
  import FooterComponent from './components/FooterComponent.vue';

  export default {
    name: 'App',
    components: {
      FooterComponent
    }
  }
</script>

