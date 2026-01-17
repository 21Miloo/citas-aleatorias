import citas from './citas.js';


const btnElemento = document.getElementById('boton-cambiar-cita');

const citaElemento = document.getElementById('cita');

const autorElemento = document.getElementById('autor');

function generarCitaAleatoria(){
  
    let indiceCita = Math.floor( Math.random() * citas.length);

    let cita = citas[indiceCita];

    // Asignamos el texto y el autor a los elementos
    citaElemento.textContent = cita.texto;
    autorElemento.textContent = cita.autor;

}

// Evento click para generar una cita aleatoria
btnElemento.addEventListener('click', generarCitaAleatoria);





