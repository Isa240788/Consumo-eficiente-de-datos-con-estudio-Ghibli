'use strict'

/* =====================================================
   VARIABLES GLOBALES
   ===================================================== */

// Variable para almacenar las películas localmente (caché)
let peliculasCache = null;

// Referencias a elementos del DOM
const output = document.getElementById('output');
const statusBadge = document.getElementById('status-badge'); 


/* =====================================================
   FUNCIÓN PARA OBTENER LAS PELÍCULAS (API + CACHÉ)
   ===================================================== */

async function obtenerPeliculas() {

    // Si los datos ya están en memoria, no volvemos a llamar a la API
    if (peliculasCache !== null) {
        statusBadge.textContent = 'Estado: Usando datos de la memoria local 🔥';
        return peliculasCache;
    }

    // Mensaje mientras se consulta la API
    statusBadge.textContent = 'Estado: Consultando API de Ghibli... ⏳';

    try {
        // Petición a la API REST
        const respuesta = await fetch('https://ghibliapi.vercel.app/films');

        // Validación de error HTTP
        if (!respuesta.ok) {
            throw new Error('No se puede conectar al servidor');
        }

        // Conversión de la respuesta a JSON
        peliculasCache = await respuesta.json();

        // Retornamos los datos obtenidos
        return peliculasCache;

    } catch (error) {
        // Manejo de errores con SweetAlert
        Swal.fire('Error', error.message, 'error');
        return [];
    }
}


/* =====================================================
   FUNCIÓN PARA MOSTRAR RESULTADOS
   ===================================================== */
/*
   Esta función:
   - Obtiene las películas (API o caché)
   - Recorre el arreglo
   - Muestra los datos en consola y pantalla
   - Usa un "formateador" para decidir qué mostrar
*/

async function mostrarResultados(formateador) {

    // Obtener películas (API o caché)
    const data = await obtenerPeliculas();

    // Limpiar pantalla
    output.innerHTML = '';
    console.clear();

    console.log("%c--- REPORTE GHIBLI ---", "color: blue; font-weight: bold");

    // Contador visual
    statusBadge.textContent = `Mostrando ${data.length} películas 🎬`;

    // Recorrer películas
    data.forEach(peli => {

        const info = formateador(peli);

        // Mostrar en consola
        console.log(info);

        // Mostrar en pantalla
        const div = document.createElement('div');
        div.className = 'film-item';
        div.innerHTML = `
        <img src="${peli.image}" alt="${peli.title}" class="film-img">
        <div class="film-text">
            <strong>${info}</strong>
        </div>
        `;
        output.appendChild(div);
    });
}


/* =====================================================
   EVENTOS DE LOS BOTONES
   ===================================================== */

// Botón: Título y Director
document.getElementById('btnDirector').addEventListener('click', () => {
    mostrarResultados(p =>
        `Título: ${p.title} | Director: ${p.director}`
    );
});

// Botón: Título y Año
document.getElementById('btnAnio').addEventListener('click', () => {
    mostrarResultados(p =>
        `Título: ${p.title} | Año: ${p.release_date}`
    );
});

// Botón: Título y Descripción
document.getElementById('btnDesc').addEventListener('click', () => {
    mostrarResultados(p =>
        `Título: ${p.title} | Descripción: ${p.description}`
    );
});

// Botón: Lista de IDs
document.getElementById('btnId').addEventListener('click', () => {
    mostrarResultados(p =>
        `ID: ${p.id}`
    );
});

// Botón: Limpiar pantalla (no borra la caché)
document.getElementById('btnLimpiar').addEventListener('click', () => {
    output.innerHTML = '';
    statusBadge.textContent =
        'Estado: Pantalla limpia (caché sigue activo)';
});
