import { createApp } from 'vue'
import App from './App.vue'
import router from './router/router'
import store from './store/store'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import "bootstrap-icons/font/bootstrap-icons.css" 
import "@/assets/styles/main.css"
import { VueFire, VueFireAuth } from 'vuefire';
import { firebaseApp } from './firebase/firebase';

const app=createApp(App)

app.use(VueFire, {
    firebaseApp,
    modules:[
        VueFireAuth(),
    ],
})

app.use(store)
app.use(router)
app.mount('#app')
