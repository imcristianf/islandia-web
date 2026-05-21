// MENSAJE DINÁMICO

const mensaje = document.getElementById("mensajeBienvenida");

const hora = new Date().getHours();

if(hora < 12){
    mensaje.innerHTML = "Buenos días, bienvenido al turismo en Islandia";
}
else if(hora < 18){
    mensaje.innerHTML = "Buenas tardes, explora Islandia";
}
else{
    mensaje.innerHTML = "Buenas noches, disfruta las auroras boreales";
}

// SLIDER

const imagenes = [
    "images/cascada.jpg",
    "images/aurora.jpg",
    "images/glaciar.jpg"
];

let indice = 0;

const slider = document.getElementById("imagenSlider");

function siguiente(){

    indice++;

    if(indice >= imagenes.length){
        indice = 0;
    }

    slider.src = imagenes[indice];
}

function anterior(){

    indice--;

    if(indice < 0){
        indice = imagenes.length - 1;
    }

    slider.src = imagenes[indice];
}

setInterval(siguiente, 3000);