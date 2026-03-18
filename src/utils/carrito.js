export const carritoUtils={
    obtener(){
        return JSON.parse(localStorage.getItem('carrito'))||{}
    },
    guardar(carro){
        localStorage.setItem('carrito', JSON.stringify(carro))
    },
    agregar(producto){
        const carro =this.obtener();
        if(carro[producto.id]){
            carro[producto.id].quantity++
        } else {
            carro[producto.id]={
                nombre: producto.nombre,
                precio: parseFloat(producto.precio),
                quantity: 1,
                imagen: producto.imagen
            };
        }
        this.guardar(carro);
    },
    contarTotal(){
        const carro=this.obtener();
        return Object.values(carro).reduce((acc, p)=>acc+p.quantity,0)
    }
}