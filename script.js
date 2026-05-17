// Arreglo global para almacenar los productos
let productos = [];

let datosGuardados = localStorage.getItem("inventario");

if (datosGuardados) {
  productos = JSON.parse(datosGuardados);
  actualizarInterfaz();
}

function guardarLocalStorage() {
  localStorage.setItem("inventario", JSON.stringify(productos));
}

function agregarProducto() {
  // 1. Capturar los valores de los inputs
  let inputCodigo = document.getElementById("codigo").value;
  let inputNombre = document.getElementById("nombre").value;
  let inputPrecio = parseFloat(document.getElementById("precio").value);
  let inputCantidad = parseInt(document.getElementById("cantidad").value);

  if (inputPrecio === 0 || inputCantidad === 0) {
    alert("No se pueden agregar productos con precio o cantidad igual a cero.");
    return;
  }

  // Validación básica para que no ingresen datos vacíos
  if (inputCodigo == "" || inputNombre === "" || isNaN(inputPrecio) || isNaN(inputCantidad)) {
    alert("Por favor, complete todos los campos con valores válidos.");
    return;
  }

  // 2. Crear el objeto producto
  let producto = {
    codigo: inputCodigo,
    nombre: inputNombre,
    precio: inputPrecio,
    cantidad: inputCantidad,
  };

  // 3. Agregar el producto al arreglo
  let existe = productos.some(p => p.codigo === inputCodigo);
  if (existe) {
    alert("El código ya existe.")
    return;
  }
  
  productos.push(producto);
  
  guardarLocalStorage();

  // 4. Limpiar los inputs para el siguiente ingreso
  document.getElementById("codigo").value = "";
  document.getElementById("nombre").value = "";
  document.getElementById("precio").value = "";
  document.getElementById("cantidad").value = "";
  document.getElementById("nombre").focus();

  // 5. Actualizar la interfaz (Tabla y Resumen)
  actualizarInterfaz();
}

function actualizarInterfaz() {
  
  mostrarProductos(productos); // Mostrar todos los productos

  let totalInventario = 0;
  let mayorValor = 0;
  let productoMayor = "";

  // Recorrer el arreglo para pintar filas y calcular estadísticas
  for (let i = 0; i < productos.length; i++) {
    let p = productos[i];
    let valor = p.precio * p.cantidad;

    // Cálculos para el resumen
    totalInventario += valor;

    if (valor > mayorValor) {
      mayorValor = valor;
      productoMayor = p.nombre;
    }
  }

  document.getElementById("total-inventario").innerText =
    "Q " + totalInventario.toFixed(2);

    if (productoMayor !== "") {
      document.getElementById("producto-mayor").innerText =
        productoMayor + " (Q " + mayorValor.toFixed(2) + ")";
    }
  }

function buscarProducto() {
  let texto = document.getElementById("busqueda").value.toLowerCase();
  let filtrados = productos.filter(p =>
    p.nombre.toLowerCase().includes(texto) ||
    p.codigo.toLowerCase().includes(texto)
  );

  mostrarProductos(filtrados);
  
}

function mostrarProductos(lista) {
  let tablaBody = document.getElementById("tabla-body");
  tablaBody.innerHTML = "";

  for (let i = 0; i < lista.length; i++) {
    let p = lista[i];
    let valor = p.precio * p.cantidad;

    let claseStock = "";

      if (p.cantidad > 5) {
        claseStock = "con-stock";
      } else if (p.cantidad === 0) {
        claseStock = "sin-stock";
      } else if (p.cantidad <= 5) {
        claseStock = "bajo-stock";
      }

    let fila = `<tr>
                <td>${i + 1}</td>
                <td>${p.codigo}</td>
                <td>${p.nombre}</td>
                <td>Q ${p.precio.toFixed(2)}</td>
                <td class="${claseStock}">${p.cantidad}</td>
                <td>Q ${valor.toFixed(2)}</td>

                <td>
                  <div class="acciones">
                    <button class="sumar-stock" onclick="sumarStock(${i})">+</button>
                    <button class="restar-stock" onclick="restarStock(${i})">-</button>
                    <button class="eliminar-producto" onclick="eliminarProducto(${i})"><img src="assets/eliminar.png" width="20"></button>
                  </div>
                </td>
            </tr>`;

    tablaBody.innerHTML += fila;
  }
}

function bajoInventario(){
  let bajos = productos.filter(p => p.cantidad <= 5);

  mostrarProductos(bajos);

}

function sumarStock(indice) {
  productos[indice].cantidad++;
  guardarLocalStorage();
  actualizarInterfaz();
}

function restarStock(indice) {
  if (productos[indice].cantidad > 0) {
    productos[indice].cantidad--;
    guardarLocalStorage();
    actualizarInterfaz();
  }
}

function eliminarProducto(indice) {
  productos.splice(indice, 1);
  guardarLocalStorage();
  actualizarInterfaz();
}