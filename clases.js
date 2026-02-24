class Producto{
    constructor(nombre, precio, categoria){
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
    }

    mostrarDetalle(){
    return `Nombre: ${this.nombre} - Precio: ${this.precio} - Categoria: ${this.categoria}`;
    }
}

const boton = document.getElementById("resultado");
const productos = []

productos.push(new Producto("Monitor", 10000, "Computo"))
productos.push(new Producto("Mouse", 350, "Accesorios"));
productos.push(new Producto("Teclado", 600, "Accesorios"));
productos.push(new Producto("Impresora", 3800, "Oficina"));
productos.push(new Producto("Audífonos", 900, "Audio"));
productos.push(new Producto("Disco Duro Externo", 2100, "Almacenamiento"));
productos.push(new Producto("Memoria USB", 250, "Almacenamiento"));
productos.push(new Producto("Webcam", 1200, "Accesorios"));
productos.push(new Producto("Tablet", 8000, "Computo"));


boton.addEventListener("click", function(){
    const productoRandom = Math.floor(Math.random() * productos.length)
    const productoRD = productos[productoRandom];

    document.getElementById("producto").innerText = productoRD.mostrarDetalle();

    genColorFn()
})

function genColorFn() {
    let randomColor = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    let hexColor = `#${randomColor}`;
    let rgbColor = hexToRgb(hexColor);

    // Update the displayed color values
    document.getElementById('colorDisplay').style.backgroundColor = hexColor;
    document.getElementById('colorHex').innerText = hexColor;
    document.getElementById('colorRgb').innerText = `RGB(${rgbColor})`;
}

function hexToRgb(hex) {
    let bigint = parseInt(hex.slice(1), 16);
    let r = (bigint >> 16) & 255;
    let g = (bigint >> 8) & 255;
    let b = bigint & 255;
    return `${r}, ${g}, ${b}`;
}