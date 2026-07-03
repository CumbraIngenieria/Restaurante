//Funcion DE NAVEGACION
function irPanel(panel) {
  switch (panel) {
    //General
    case "salir":
      window.location.href = "/index.html";
      break;
    //Jefe
    case "gestion-empleados":
      window.location.href = "./m.gestionEmpleados.html";
      break;
    case "ventas":
      window.location.href = "./m.reporteVentas.html";
      break;
    case "gestion-menu":
      window.location.href = "./m.gestionMenu.html";
      break;
    //Mesero
    case "menu":
      window.location.href = "./m.menu.html";
      break;
    case "crear-pedido":
      window.location.href = "././m.crearPedido.html";
      break;
    case "cobro":
      window.location.href = "././m.cobro.html";
      break;
    //cocina
    case "ver-pedidos":
      window.location.href = "././m.verPedidos.html";
      break;
    //default
    default:
      console.error("Panel no reconocido: " + panel);
  }
}

//BOTON ABRE MENU LATERAL
function AbreMenu() {
  document.querySelector(".Popciones").classList.toggle("activo");
  document.querySelector(".plateral").classList.toggle("activo");
}

// Detectar clic fuera del panel
document.addEventListener("click", (event) => {
  const panel = document.querySelector(".plateral");
  const opciones = document.querySelector(".Popciones");

  if (!panel.contains(event.target) && !opciones.contains(event.target)) {
    panel.classList.remove("activo");
    opciones.classList.remove("activo");
  }

});

//Funcion eventos de los botones del menu lateral
document.addEventListener("DOMContentLoaded", function () {
  // Botón para abrir/cerrar menú
  const btnToggleMenu = document.querySelector(".Menu-Opciones");
  if (btnToggleMenu) {
    btnToggleMenu.addEventListener("click", AbreMenu);
  }

  // Botones de navegación (usan variable data-panel)
  const botonesNavegacion = document.querySelectorAll("[data-panel]");
  botonesNavegacion.forEach((boton) => {
    boton.addEventListener("click", function () {
      const panel = this.getAttribute("data-panel");
      irPanel(panel);
    });
  });
});
