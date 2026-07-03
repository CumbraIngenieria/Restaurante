// ====== modalAgregarPlato.js ======

function crearModalAgregar(onGuardar) {
  if (document.getElementById("modalAgregarPlato")) return;

  const modal = document.createElement("div");
  modal.id = "modalAgregarPlato";
  modal.className = "modal-overlay";

  modal.innerHTML = `
    <section class="formulario">
        <span id="btnCerrarModal" class="btn-cerrar-modal">&times;</span>

        <h3>Agregar Plato</h3>
        <form id="formAgregarPlato">
            <div class="campo">
                <label for="nombre">Nombre del plato</label>
                <input type="text" id="nombre" name="nombre" placeholder="Ej. Lomo Saltado" required>
            </div>

            <div class="fila-doble">
                <div class="campo">
                    <label for="precio">Precio (s/)</label>
                    <input type="number" id="precio" name="precio" min="1" step="0.50" required>
                </div>

                <div class="campo">
                    <label for="categoria">Categoría</label>
                    <select id="categoria" name="categoria" required>
                        <option value="">Seleccione...</option>
                        <option value="entrada">Entrada</option>
                        <option value="plato-fondo">Plato de fondo</option>
                        <option value="postre">Postre</option>
                        <option value="bebida">Bebida</option>
                    </select>
                </div>
            </div>

            <div class="campo">
                <label for="descripcion">Descripción</label>
                <textarea id="descripcion" name="descripcion" rows="3" placeholder="Breve descripción del plato"></textarea>
            </div>

            <button type="submit">✅ Guardar</button>
        </form>
    </section>
  `;

  document.body.appendChild(modal);

  document.getElementById("btnCerrarModal").addEventListener("click", () => {
    modal.remove();
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.remove();
  });

  document
    .getElementById("formAgregarPlato")
    .addEventListener("submit", (e) => {
      e.preventDefault();

      const datos = {
        nombre: document.getElementById("nombre").value,
        precio: document.getElementById("precio").value,
        categoria: document.getElementById("categoria").value,
        descripcion: document.getElementById("descripcion").value,
      };

      // Delega el guardado real a quien use este modal (ej. renderMenu.js con Supabase)
      if (typeof onGuardar === "function") {
        onGuardar(datos);
      }

      modal.remove();
    });
}

export { crearModalAgregar };
