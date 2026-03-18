import { createStore } from 'vuex'
import { auth, db } from '../firebase/firebase.js' 
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth'
import { doc, setDoc, getDoc, collection, getDocs } from 'firebase/firestore'

export default createStore({
  state: {
    productos: [],
    usuario: null,
    carrito: JSON.parse(localStorage.getItem('carrito')) || {}
  },
  getters: {
    totalItems: (state) => Object.values(state.carrito).reduce((acc, p) => acc + p.quantity, 0),
    listaCarrito: (state) => Object.values(state.carrito),
    esAdmin: (state) => state.usuario?.rol === 'admin' 
  },
  mutations: {
    SET_PRODUCTOS(state, payload) { state.productos = payload },
    SET_USUARIO(state, payload) { state.usuario = payload },
    
    AGREGAR_AL_CARRITO(state, producto) {
      const carritoAux = { ...state.carrito };
      if (carritoAux[producto.id]) {
        carritoAux[producto.id].quantity++;
      } else {
        carritoAux[producto.id] = {
          id: producto.id,
          nombre: producto.nombre || producto.title,
          precio: parseFloat(producto.precio),
          quantity: 1,
          imagen: producto.imagen || producto.image
        };
      }
      state.carrito = carritoAux;
      localStorage.setItem('carrito', JSON.stringify(state.carrito));
    },

    MODIFICAR_CANTIDAD(state, { id, cambio }) {
      if (state.carrito[id]) {
        state.carrito[id].quantity += cambio;
        if (state.carrito[id].quantity <= 0) delete state.carrito[id];
        state.carrito = { ...state.carrito };
        localStorage.setItem('carrito', JSON.stringify(state.carrito));
      }
    },

    ELIMINAR_ITEM(state, id) {
      delete state.carrito[id];
      state.carrito = { ...state.carrito };
      localStorage.setItem('carrito', JSON.stringify(state.carrito));
    },

    LIMPIAR_CARRITO(state) {
      state.carrito = {};
      localStorage.removeItem('carrito');
    }
  },
  actions: {
    async cargarProductos({ commit }) {
      try {
        const querySnapshot = await getDocs(collection(db, "productos"));
        const prods = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        commit('SET_PRODUCTOS', prods);
      } catch (error) {
        console.error("Error al cargar productos:", error);
      }
    },
    async registrarUsuario({ commit }, { email, password }) {
      try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const usuarioPerfil = {
          uid: res.user.uid,
          email: res.user.email,
          rol: 'cliente',
          fechaCreacion: new Date().toISOString()
        };
        await setDoc(doc(db, "usuarios", res.user.uid), usuarioPerfil);
        commit('SET_USUARIO', usuarioPerfil);
      } catch (error) {
        console.error("Error en registro:", error.message); 
        throw error; 
      }
    },
    async login({ commit }, { email, password }) {
      try {
        const res = await signInWithEmailAndPassword(auth, email, password);
        const docRef = doc(db, "usuarios", res.user.uid);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          commit('SET_USUARIO', docSnap.data());
        } else {
          commit('SET_USUARIO', { email: res.user.email, uid: res.user.uid, rol: 'cliente' });
        }
      } catch (error) {
        console.error("Error en login:", error.message); 
        throw error;
      }
    },
    async logout({ commit }) {
      await signOut(auth);
      commit('SET_USUARIO', null);
    },
    detectarUsuario({ commit }) {
      onAuthStateChanged(auth, async (user) => {
        if (user) {
          const docRef = doc(db, "usuarios", user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            commit('SET_USUARIO', docSnap.data());
          } else {
            commit('SET_USUARIO', { email: user.email, uid: user.uid, rol: 'cliente' });
          }
        } else {
          commit('SET_USUARIO', null);
        }
      });
    }
  }
})
