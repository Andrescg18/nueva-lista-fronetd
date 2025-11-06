
const input = document.getElementById("tareaInput");
const btnAgregar = document.getElementById("agregarBtn");
const lista = document.getElementById("listaTareas");


btnAgregar.addEventListener("click", agregarTarea);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") agregarTarea();
});

function agregarTarea() {
  const texto = input.value.trim();

  if (texto === "") {
    alert("Por favor, escribe una tarea antes de agregar.");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    ${texto}
    <button class="btn-eliminar">X</button>
  `;

  lista.appendChild(li);
  input.value = "";


  li.querySelector(".btn-eliminar").addEventListener("click", () => {
    li.remove();
  });
}
