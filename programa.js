let pantalla = document.getElementById("pantalla");

let boton1= document.getElementById("boton1");
let boton2= document.getElementById("boton2");

let botonSumar= document.getElementById("botonSuma");
let botonIgual= document.getElementById("botonIgual");

function agregarCaracter(texto){
    pantalla.value += texto;
}

boton1.addEventListener(
    "click",
    function (){
        agregarCaracter("1")
    }
)

boton2.addEventListener(
    "click",
    function (){
        agregarCaracter("2")
    }
)

botonSuma.addEventListener(
    "click",
    function (){
        agregarCaracter("+")
    }
)

botonIgual.addEventListener(
    "click",
    function (){
        hacerPeticion()
    }
)

async function hacerPeticion(){
    const urlCalcular ="http://127.0.0.1:8000/calcular";

    let expresion= pantalla.value;
    expresion = encodeURIComponent(expresion);

    let respuesta = await fetch(urlCalcular+"?"+"expresion="+expresion);

    let datos = await respuesta.json ();

    pantalla.value=datos.resultado;
}