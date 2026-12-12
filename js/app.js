// Lista de tareas
const tareas = [
  { titulo: "Comprar café", prioridad: "alta", estado: "pendiente" },
  { titulo: "Leer", prioridad: "baja", estado: "completada" },
];

// Validar el título
function esTituloValido(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}

// Crear una tarea
function crearTarea(titulo, prioridad) {
  if (!esTituloValido(titulo)) {
    console.log("Título no válido");
    return false;
  }

  tareas.push({
    titulo: titulo,
    prioridad: prioridad,
    estado: "pendiente"
  });

  return true;
}

// Contar las tareas pendientes
function contarPendientes() {
  return tareas.filter(t => t.estado === "pendiente").length;
}

// Listar todas las tareas
function listar() {
  for (const t of tareas) {
    console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
  }
}
const lista = document.querySelector("#lista-tareas");

function renderTareas() {
  lista.innerHTML = "";

  if (tareas.length === 0) {
    lista.innerHTML = "<li>No hay tareas. Crea la primera.</li>";
    return;
  }

  for (const tarea of tareas) {
    const li = document.createElement("li");
    li.textContent = `${tarea.titulo} (${tarea.prioridad})`;
    li.classList.add("tarea");

    if (tarea.estado === "completada") {
      li.classList.add("hecha");
    }

    lista.append(li);
  }
}

renderTareas();