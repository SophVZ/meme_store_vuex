//import { createStore } from 'vuex'

/*export default createStore({
  state: {
  },
  getters: {
  },
  mutations: {
  },
  actions: {
  },
  modules: {
  }
})*/
import { createStore } from 'vuex'
import { db } from '../firebase/index.js' // Tu archivo de config
import { collection, getDocs, addDoc } from 'firebase/firestore'
import productosLocales from '../assets/productos.json'


export default createStore({
  state: {
    productos: [],
    usuario: null
  },
  mutations: {
    SET_PRODUCTOS(state, productos) { state.productos = productos },
    SET_USUARIO(state, user) { state.usuario = user }
  },
  actions: {
  async subirJsonAFirebase() {
    console.log("--- INICIANDO SUBIDA A FIREBASE ---");
    try {
      // 1. Validamos que el JSON tenga datos (ajusta si tu JSON tiene una propiedad .productos)
      const datos = Array.isArray(productosLocales) ? productosLocales : productosLocales.productos;
      
      console.log("Productos a subir:", datos.length);

      for (const prod of datos) {
        console.log("Subiendo:", prod.nombre || "Producto sin nombre");
        // collection(db, "productos") crea la colección si no existe
        await addDoc(collection(db, "productos"), prod);
      }
      
      console.log("¡TODOS LOS PRODUCTOS SUBIDOS CON ÉXITO!");
      alert("Base de datos de Firebase cargada con 20 productos");
    } catch (error) {
      console.error("Error al subir los productos:", error);
    }
  },

  async cargarProductos({ commit }) {
    console.log("Consultando productos en Firestore...");
    const querySnapshot = await getDocs(collection(db, "productos"));
    const prods = [];
    querySnapshot.forEach((doc) => {
      prods.push({ id: doc.id, ...doc.data() });
    });
    commit('SET_PRODUCTOS', prods);
    console.log("Productos en el State de Vuex:", prods.length);
  }
}

})
