// ====== renderMenu.js ======

// Importar cliente de Supabase
import { supabase } from "../supabase.js";
import { crearModalAgregar } from "../FunJefe/JefeFun.js";
// ====== ACCESO A ELEMENTOS ======
function obtenerElementoContenido() {
  return document.querySelector(".contenido");
}

// Consulta SQL a Supabase para traer el menú disponible
async function traerMenuDeSuabase() {
  console.log("Trayendo menú desde Supabase...");

  const { data, error } = await supabase
    .from("menu")
    .select("*")
    .eq("disponible", true)
    .order("tipo", { ascending: true })
    .order("nombre", { ascending: true });

  if (error) {
    console.error("Error de Supabase:", error);
    return [];
  }

  console.log("Platos recibidos:", data);
  return data || [];
}

// ====== FUNCIÓN PARA AGRUPAR PLATOS POR TIPO ======
function agruparPlatosPorTipo(platos) {
  const agrupado = {};

  platos.forEach((plato) => {
    if (!agrupado[plato.tipo]) {
      agrupado[plato.tipo] = [];
    }
    agrupado[plato.tipo].push(plato);
  });

  return agrupado;
}

//Creacion de los HTML
function crearCardPlato(plato) {
  return `
        <div class="Op-Menu" data-plato-id="${plato.id}">
            <div class="N-OP_M">${plato.nombre}</div>
            <img src="${plato.imagen_url}" alt="${plato.nombre}">
            <div class="P-OP_M">s/${plato.precio}</div>
            <div class="D-OP_M">${plato.descripcion}</div>
        </div>
    `;
}

// ====== MODIFICACIÓN DE CONTENIDO ======
async function renderizarMenu() {
  const contenido = obtenerElementoContenido();

  if (!contenido) {
    console.error("No se encontró elemento .contenido");
    return;
  }

  const platos = await traerMenuDeSuabase();

  // Validar que haya datos
  if (platos.length === 0) {
    contenido.innerHTML = "<p>No hay platos disponibles</p>";
    return;
  }

  // Agrupar platos por tipo
  const menuAgrupado = agruparPlatosPorTipo(platos);

  // Construir HTML
  let html = "<h3>= = = = Menú = = = =</h3>";

  Object.keys(menuAgrupado).forEach((tipo) => {
    html += `<h4>- - - ${tipo} - - -</h4>`;
    html += '<div class="Orden">';

    menuAgrupado[tipo].forEach((plato) => {
      html += crearCardPlato(plato);
    });

    html += "</div>";
  });

  // Modificar innerHTML del DOM
  contenido.innerHTML = html;

  // PUNTO 4: Aplicar estilos si es necesario
  const titulo = contenido.querySelector("h3");
  if (titulo) {
    titulo.style.color = "#333";
    titulo.style.textAlign = "center";
    titulo.style.marginBottom = "20px";
  }
}

// ====== RENDERIZAR MENÚ PARA JEFE (CON BOTONES) ======
async function renderizarMenuJefe() {
  const contenido = obtenerElementoContenido();

  if (!contenido) {
    console.error("No se encontró elemento .contenido");
    return;
  }

  const platos = await traerMenuDeSuabase();

  if (platos.length === 0) {
    contenido.innerHTML = "<p>No hay platos disponibles</p>";
    return;
  }

  const menuAgrupado = agruparPlatosPorTipo(platos);

  // Construir HTML con botones
  let html = `
        <h3>= = = = Gestionar Menú = = = = =</h3>
        <div style="margin-bottom: 20px;">
            <button class="btnM" id="btnAgregar">➕ Agregar</button>
            <button class="btnM" id="btnEditar">✎ Editar</button>
            <button class="btnM" id="btnEliminar">🗑 Eliminar</button>
        </div>
    `;

  Object.keys(menuAgrupado).forEach((tipo) => {
    html += `<h4>- - - ${tipo} - - -</h4>`;
    html += '<div class="Orden">';

    menuAgrupado[tipo].forEach((plato) => {
      html += `
                <div class="Op-Menu" data-plato-id="${plato.id}">
                    <div class="N-OP_M">${plato.nombre}</div>
                    <img src="${plato.imagen_url}" alt="${plato.nombre}">
                    <div class="P-OP_M">s/${plato.precio}</div>
                    <div class="D-OP_M">${plato.descripcion}</div>
                </div>
                <script> </script>
            `;
    });

    html += "</div>";
  });

  // Modificar DOM
  contenido.innerHTML = html;

  // Agregar estilos
  const titulo = contenido.querySelector("h3");
  if (titulo) {
    titulo.style.color = "#333";
    titulo.style.textAlign = "center";
  }


  document.getElementById("btnAgregar")?.addEventListener("click", () => {
    crearModalAgregar();
  });

  document.getElementById("btnEditar")?.addEventListener("click", () => {
    // FormularioEditar(); // aún no implementada, evita el error
    alert("Editar plato (pendiente)");
  });

  document.getElementById("btnEliminar")?.addEventListener("click", () => {
    alert("Eliminar plato");
  });
}

// Exportar funciones
export { renderizarMenu, renderizarMenuJefe };
