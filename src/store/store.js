import { createStore } from 'vuex'
import { auth, db } from '../firebase/firebase.js' 
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth'
import { collection, getDocs } from 'firebase/firestore'

export default createStore({
  state: {
    productos: [],
    usuario: null,
    carrito: []
  },
  mutations: {
    SET_PRODUCTOS(state, payload) { state.productos = payload },
    SET_USUARIO(state, payload) { state.usuario = payload },
    SET_CARRITO(state, payload) { state.carrito.push(payload) } // Lógica básica de carrito
  },
  actions: {
    // 1. CARGAR PRODUCTOS DE LA API (FIRESTORE) - Aquí usamos 'db'
    async cargarProductos({ commit }) {
      try {
        const querySnapshot = await getDocs(collection(db, "productos"));
        const prods = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        commit('SET_PRODUCTOS', prods);
      } catch (error) {
        console.error("Error al cargar productos:", error);
      }
    },

    // 2. REGISTRO DE USUARIOS
    async registrarUsuario({ commit }, { email, password }) {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      commit('SET_USUARIO', { email: res.user.email, uid: res.user.uid });
    },

    // 3. LOGIN DE USUARIOS
    async login({ commit }, { email, password }) {
      const res = await signInWithEmailAndPassword(auth, email, password);
      commit('SET_USUARIO', { email: res.user.email, uid: res.user.uid });
    },

    // 4. LOGOUT (CERRAR SESIÓN)
    async logout({ commit }) {
      await signOut(auth);
      commit('SET_USUARIO', null);
    },

    // 5. PERSISTENCIA: Detectar si el usuario ya estaba logueado
    detectarUsuario({ commit }) {
      onAuthStateChanged(auth, (user) => {
        if (user) {
          commit('SET_USUARIO', { email: user.email, uid: user.uid });
        } else {
          commit('SET_USUARIO', null);
        }
      });
    }
  }
})
