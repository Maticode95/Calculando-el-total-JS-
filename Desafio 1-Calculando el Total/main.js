// VARIABLES
const precioBase = 100;
const stock = 10;
let cantidad = 1;
let total = precioBase * cantidad;

// ELEMENTOS DEL DOM
const precioBaseSpan = document.getElementById('precio');
const unidadesSpan = document.getElementById('unidades');
const totalSpan = document.getElementById('total');
const btnIncrementar = document.getElementById('aumentar');
const btnDecrementar = document.getElementById('disminuir');

precioBaseSpan.innerHTML = precioBase;
unidadesSpan.innerHTML = cantidad;
totalSpan.innerHTML = total;

// EVENTOS
btnIncrementar.addEventListener('click', () => {
	if (cantidad === stock) return;
	cantidad = cantidad + 1;
	unidadesSpan.innerHTML = cantidad;
	total = precioBase * cantidad;
	totalSpan.innerHTML = total;
});

btnDecrementar.addEventListener('click', () => {
	if (cantidad === 0) return;
	cantidad = cantidad - 1;
	unidadesSpan.innerHTML = cantidad;
	total = precioBase * cantidad;
	totalSpan.innerHTML = total;
});
