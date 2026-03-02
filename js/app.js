/* =============================================
   script.js - JavaScript personalizado
   Ramen Kuroi Landing Page
   
   Contiene manipulación básica del DOM:
   - Eventos onclick desde HTML
   - alert() para mensajes
   - Captura de datos de formularios
   - Modificación de contenido y estilos con JS
   ============================================= */


/* =============================================
   1. FUNCIÓN: mostrarBienvenida()
   Se llama con onclick en el botón del Hero.
   Muestra un alert de bienvenida al usuario.
   ============================================= */
function mostrarBienvenida() {
  // alert() muestra una ventana emergente del navegador
  alert("¡Bienvenido a Ramen Kuroi! 🍜\nExplora nuestro menú y encuentra tu bowl favorito.");
}


/* =============================================
   2. FUNCIÓN: agregarAlPedido(nombrePlato)
   Se llama con onclick en los botones "Pedir"
   de las cards del menú.
   Recibe el nombre del plato como argumento.
   ============================================= */
function agregarAlPedido(nombrePlato) {
  // Muestra un alert con el nombre del plato seleccionado
  alert("¡Excelente elección! 🍜\n\"" + nombrePlato + "\" ha sido agregado a tu pedido.\n\nPuedes reservar tu mesa en la sección de abajo.");
}


/* =============================================
   3. FUNCIÓN: procesarReserva(event)
   Se llama cuando se envía el formulario de reservas.
   Captura los datos del formulario con getElementById.
   Muestra un mensaje de confirmación sin recargar la página.
   ============================================= */
function procesarReserva(event) {
  // Evita que la página se recargue al enviar el formulario
  event.preventDefault();

  // ---- Captura de datos del formulario con getElementById ----
  // .value obtiene el texto que el usuario escribió en cada campo
  var nombre   = document.getElementById("nombre").value;
  var email    = document.getElementById("email").value;
  var fecha    = document.getElementById("fecha").value;
  var personas = document.getElementById("personas").value;

  // ---- Formatear la fecha para que se lea mejor ----
  // Convierte "2024-12-25" en "25/12/2024"
  var partesFecha = fecha.split("-");  // Divide la fecha por guiones: ["2024","12","25"]
  var fechaFormateada = partesFecha[2] + "/" + partesFecha[1] + "/" + partesFecha[0];

  // ---- Mostrar mensaje de confirmación en la página ----
  // Seleccionamos el div de confirmación por su ID
  var mensajeDiv = document.getElementById("mensajeConfirmacion");

  // Construimos el texto del mensaje con los datos capturados
  mensajeDiv.innerHTML =
    "✅ <strong>¡Reserva confirmada, " + nombre + "!</strong><br>" +
    "📅 Fecha: " + fechaFormateada + "<br>" +
    "👥 Personas: " + personas + "<br>" +
    "📧 Confirmación enviada a: " + email;

  // Quitamos la clase "d-none" de Bootstrap para hacer visible el mensaje
  // (Bootstrap usa d-none para display:none)
  mensajeDiv.classList.remove("d-none");

  // ---- Limpiar el formulario después de enviar ----
  document.getElementById("formularioReserva").reset();

  // ---- Hacer scroll suave hasta el mensaje de confirmación ----
  mensajeDiv.scrollIntoView({ behavior: "smooth", block: "nearest" });
}


/* =============================================
   4. FUNCIÓN: abrirRedSocial(nombreRed)
   Se llama con onclick en los íconos del footer.
   Simula la apertura de una red social con un alert.
   (En un proyecto real, los hrefs serían URLs reales)
   ============================================= */
function abrirRedSocial(nombreRed) {
  alert("📱 Próximamente en " + nombreRed + "!\nSíguenos para novedades y promociones exclusivas.");
}


/* =============================================
   5. EFECTO: Cambiar estilo del Navbar al hacer scroll
   Modifica el fondo del navbar con JS cuando el usuario
   baja más de 80px en la página.
   ============================================= */

// window.addEventListener escucha eventos del navegador
// "scroll" se dispara cada vez que el usuario mueve la página
window.addEventListener("scroll", function () {

  // Obtenemos el elemento navbar por su ID
  var navbar = document.getElementById("mainNavbar");

  // window.scrollY dice cuántos píxeles se ha bajado en la página
  if (window.scrollY > 80) {
    // Si bajó más de 80px: fondo más sólido y sombra
    // classList.add agrega una clase CSS al elemento
    navbar.style.backgroundColor = "rgba(13, 6, 0, 0.98)";
    navbar.style.boxShadow = "0 2px 20px rgba(192, 57, 43, 0.3)";
  } else {
    // Si está cerca del tope: fondo semi-transparente original
    navbar.style.backgroundColor = "rgba(13, 6, 0, 0.9)";
    navbar.style.boxShadow = "none";
  }

});


/* =============================================
   6. Marcar el año actual en el copyright del footer
   Modifica el contenido de un elemento con JS.
   (Nota: En este caso el año ya está en el HTML,
    pero aquí mostramos cómo hacerlo con JS también)
   ============================================= */

// Se ejecuta cuando el HTML ha terminado de cargarse
document.addEventListener("DOMContentLoaded", function () {

  // Obtenemos el año actual
  var anioActual = new Date().getFullYear();

  // Buscamos el párrafo del copyright
  var copyright = document.querySelector(".footer-copyright");

  // Si lo encontró, actualizamos su texto con innerHTML
  if (copyright) {
    copyright.innerHTML =
      "© " + anioActual + " Ramen Kuroi. Todos los derechos reservados.";
  }

});
