# 🎬 Studio Ghibli API – Optimizador de Consultas

Proyecto frontend desarrollado en **HTML, CSS y JavaScript** que consume la **API REST pública de Studio Ghibli**, optimizando las consultas mediante **caché local**, mejorando la experiencia de usuario con animaciones, tooltips y una interfaz inspirada en *The Tale of the Princess Kaguya*.

---

## 🌐 API Utilizada

- **Studio Ghibli API**
- Endpoint:
[Ghibli Api](https://ghibliapi.vercel.app/films)

---

## 🎯 Objetivo del Proyecto

- Consumir una API REST usando `fetch`
- Mostrar distintos datos según la acción del usuario
- Optimizar la comunicación con la API usando **caché local**
- Aplicar mejoras visuales y de experiencia de usuario

---

## 🧠 Funcionalidades Implementadas

### ✅ Consumo de API REST

- Se obtiene la lista de películas desde la API de Ghibli
- Manejo de errores con **SweetAlert2**

### ✅ Caché Local

- La API se consulta **solo la primera vez**
- Las siguientes acciones usan datos almacenados en memoria

### ✅ Botones de acción

Cada botón muestra información distinta:

- 🎬 **Título y Director**
- 📅 **Título y Año**
- 📝 **Título y Descripción**
- 🆔 **Lista de IDs**
- 🧹 **Limpiar pantalla** (sin borrar caché)

---

## ✨ Mejoras de Experiencia de Usuario (UX)

- Tooltips hechos **solo con CSS**
- Contador dinámico de resultados
- Animación al cargar películas
- Efecto *hover* con escala suave
- Paleta de colores inspirada en  
**The Tale of the Princess Kaguya**
- Visualización de imágenes oficiales de cada película

---

## 🖼️ Interfaz

- Diseño responsive
- Estilo limpio y minimalista
- Uso de tipografía **Poppins**
- Tarjetas con imagen + información

---

## 🛠️ Tecnologías Utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- SweetAlert2

---

## 📁 Estructura del Proyecto

````text
📦 ghibli-api
┣ index.html
┣ style.css
┣ script.js
┗ README.md
````

---

## 🚀 Cómo ejecutar el proyecto

1. Clonar o descargar el repositorio
2. Abrir `index.html` en el navegador
3. Presionar cualquier botón para consultar las películas

> No requiere servidor ni instalación adicional.

---

## 👩‍💻 Autora

⭐ *Proyecto desarrollado con fines educativos.*
