const btn = document.getElementById('agregar');
const input = document.getElementById('inputText');
const listaNotas = document.getElementById('listaNotas');

// Arreglo en memoria
let notas = [];

// ==============================
// CARGAR NOTAS AL INICIAR
// ==============================
const notasGuardadas = localStorage.getItem('notas');

if (notasGuardadas) {
  notas = JSON.parse(notasGuardadas);
  notas.forEach(nota => renderNota(nota));
  console.log(`Se cargaron ${notas.length} notas desde Local Storage`);
}

// ==============================
// EVENTO AGREGAR
// ==============================
btn.addEventListener('click', () => {
  if (input.value.trim() === '') {
    console.log('No hay nada por aquí...');
    return;
  }

  const textoNota = input.value.trim();

  // Actualizar arreglo
  notas.push(textoNota);
  guardarNotas();

  // Renderizar
  renderNota(textoNota);

  input.value = '';
  input.focus();

  console.log('Nota agregada');
});

// ==============================
// FUNCIONES
// ==============================
function renderNota(texto) {
  const li = document.createElement('li');
  li.textContent = texto;

  const btnEliminar = document.createElement('button');
  btnEliminar.textContent = 'Eliminar';

  btnEliminar.addEventListener('click', () => {
    listaNotas.removeChild(li);

    // Eliminar del arreglo
    notas = notas.filter(nota => nota !== texto);
    guardarNotas();

    console.log('Nota eliminada');
  });

  li.appendChild(btnEliminar);
  listaNotas.appendChild(li);
}

function guardarNotas() {
  localStorage.setItem('notas', JSON.stringify(notas));
  console.log('Notas guardadas en Local Storage:', notas);
}
