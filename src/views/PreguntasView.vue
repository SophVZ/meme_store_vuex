<template>
    <header>
        <nav class="navbar navbar--verde sticky-top">
            <div class="container-fluid">
                <router-link class="navbar-brand" to="/"> Meme Store </router-link>
                <p class="text-center fw-bold fs-4 m-auto d-none d-md-block">Preguntas Frecuentes (FAQception)</p>
                <LoginButton/>
                <router-link class="btn btn-success ms-2 ancho-btn" to="/carrito">
                        <img src="/assets/IMG/cart.svg" alt="carrito" width="30" height="24" class="d-inline-block align-text-top">
                        Carrito <span>&nbsp;</span><span>{{ totalItems }}</span>
                </router-link>
            </div>
        </nav>                                          
    </header>
    <main class="flex-grow-1 border-bottom mx-1">
        <h6 class="text-center m-4 p-2">(Sección sugerida por la IA, ya que se nos acabaron los Brain coins...) Shameee.</h6>
        <div class="accordion mx-auto mb-5 " id="accordionMeme" style="max-width: 800px;">
            <div v-for="faq in faqs" :key="faq.id" class="accordion-item border border-white">
                <h2 class="accordion-header">
                    <button class="accordion-button" type="button" :class="{'collapsed': preguntaActiva!==faq.id}" @click="preguntaActiva=(preguntaActiva===faq.id?null:faq.id)">
                        {{ faq.title }}
                    </button>
                </h2>
                <div class="accordion-collapse collapse" :class="{'show':preguntaActiva===faq.id}">
                    <div class="accordion-body">
                        {{ faq.content }}
                    </div>
                </div>
            </div>            
        </div>
    </main>
</template>

<script>
    import { carritoUtils } from '@/utils/carrito';
    import LoginButton from '@/components/LoginButton.vue' 

    export default{
        name:'PreguntasView',
        components: {
            LoginButton
        },
        data(){
            return{
                totalItems:0,
                preguntaActiva: null,
                faqs: [
                    { id: 1, title: '¿Qué son las Brain Coins?', content: 'Es nuestra moneda oficial. No valen nada en el mundo real, pero te cuestan <strong>espacio de almacenamiento cerebral</strong>. Al comprar un meme, borramos un recuerdo de tu infancia para hacer espacio al nuevo archivo .jpg.' },
                    { id: 2, title: '¿Son estos memes NFTs?', content: '¡No! Los NFTs son imágenes caras en la blockchain. Nosotros somos una <strong>sátira de los NFTs</strong>: te vendemos el derecho a decir que eres dueño de un meme que todo el mundo puede descargar con click derecho. Es mucho más honesto.' },
                    { id: 3, title: '¿Qué pasa si me quedo sin almacenamiento cerebral?', content: 'Empezarás a olvidar cómo usar una cuchara o el nombre de tu perro. Es un pequeño precio a pagar por tener el meme de <em>"Hide the Pain Harold"</em> en resolución 4K.' },
                    { id: 4, title: '¿Qué es el Memeception?', content: 'Es el proceso de comprar un meme sobre comprar memes dentro de una tienda que es un meme. Si sientes un mareo existencial al leer esto, es porque el <strong>almacenamiento cerebral</strong> se está indexando correctamente. No intentes entenderlo, solo ríete.' },
                    { id: 5, title: '¿Puedo revender mis memes por más Brain Coins?', content: 'Claro, pero el mercado de memes es volátil. Hoy un "Dux" vale 500 neuronas y mañana, tras un hilo de Twitter, podría valer menos que el recuerdo de lo que cenaste ayer. <strong>Invierte bajo tu propio riesgo neurobiológico</strong>.' },
                    { id: 6, title: '¿Cómo recupero espacio de almacenamiento?', content: 'Para recuperar <strong>Brain Coins</strong>, debes desinstalar un meme de tu memoria. Advertencia: esto puede causar efectos secundarios como olvidar las tablas de multiplicar o por qué entraste a una habitación.'}
                ]
            }
        },
        mounted(){
            this.actualizarContador();
            this.irArriba();
        },
        methods:{
            actualizarContador(){
                this.totalItems=carritoUtils.contarTotal()
            },
            irArriba(){
                window.scrollTo({top: 0, behavior:'instant'})
            }
        }
    }
</script>

<style scoped>
    .accordion-button {
        background-color:rgb(211, 240, 179) ;
        color: #0a4116;
    }
    .accordion-button:focus {
        box-shadow: 0 0 0 0.25rem rgba(40, 167, 69, 0.25);
    }
    .accordion-body{
        background-color: rgb(231, 245, 206);
    }
</style>