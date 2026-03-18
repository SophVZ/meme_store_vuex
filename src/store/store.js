import { createStore } from 'vuex'
import { signOut } from 'firebase/auth' 
import { auth, db } from '../firebase/config' 

export default createStore({
state: {
  productos: [],
  usuario: null,
  carrito: [] // <-- Nuevo
},
  getters: {
  },
  mutations: {
  },
actions: {
  async logout({ commit }) {
    try {
      // Ahora 'signOut' y 'auth' ya están definidos arriba
      await signOut(auth); 
      commit('SET_USUARIO', null);
      console.log("Sesión cerrada");
    } catch (error) {
      console.error("Error al salir:", error);
    }
  },
  // ... tus otras acciones
},
  modules: {
  }
})
