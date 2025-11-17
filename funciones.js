
//1 - Calcular el area de un rectángulo
function calcularAreaRectangulo(longitud, ancho) {
  return longitud * ancho;
}

console.log('1. Área de Rectángulo:', calcularAreaRectangulo(5, 3));

//2 - Contar palabras en una cadena

function contarPalabras(cadena) {
  // Divido la cadena cuando encuentro espacios (\s+) y filtro las cadenas vacías.
  const palabras = cadena.split(/\s+/).filter(word => word.length > 0);
  return palabras.length;
}

console.log('2. Contar Palabras:', contarPalabras("Humahuaca es un lugar copado"));

//3. Contar vocales en una cadena

function contarVocales(cadena) {
  // Convierto a minúsculas y uso una expresión regular para encontrar todas las vocales.
  const vocalesEncontradas = cadena.toLowerCase().match(/[aeiou]/g);

  return vocalesEncontradas ? vocalesEncontradas.length : 0;
}

console.log('3. Contar Vocales:', contarVocales("JavaScript")); // Resultado: 3


//4 - Encontrar el palíndromo

function esPalindromo(str) {
  // Paso a minúsculas y elimino espacios
  const cadenaLimpia = str.toLowerCase().replace(/\s/g, '');
  
  // Revierto la cadena limpia
  const cadenaRevertida = cadenaLimpia.split('').reverse().join('');

  // Comparo la cadena limpia con la revertida
  return cadenaLimpia === cadenaRevertida;
}

console.log('4. Es Palíndromo (neuquen):', esPalindromo("neuquen")); // true
console.log('4. Es Palíndromo (reconocer):', esPalindromo("reconocer")); // true
console.log('4. Es Palíndromo (Hola):', esPalindromo("Hola")); // false

//5 - Convertir la edad de un perro a años humanos

function edadCanina(edadHumana) {
  const edadCaninaCalculada = edadHumana * 7;
  console.log('5. Edad Canina:', `Tu perro tiene ${edadCaninaCalculada} años humanos`);
}

edadCanina(7);

//6 - Convertir la primera letra de cada palabra en mayúscula

function capitalizarPalabras(cadena) {
  return cadena.split(' ') // Divide la cadena por espacios
    .map(palabra => {
      if (palabra.length === 0) return '';
      // Retorna la primera letra en mayúscula + el resto en minúscula
      return palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase();
    })
    .join(' '); // Une las palabras de nuevo en una cadena
}

console.log('6. Capitalizar Palabras:', capitalizarPalabras("hola mundo desde javascript"));

// 7 - Generar los primeros N números de la sucesión de Fibonacci

function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  const secuencia = [0, 1];

  for (let i = 2; i < n; i++) {
    const siguienteNumero = secuencia[i - 1] + secuencia[i - 2];
    secuencia.push(siguienteNumero);
  }

  return secuencia;
}

console.log('7. Fibonacci (5):', fibonacci(5)); // Resultado: [0, 1, 1, 2, 3]

// Datos para Ejercicios 8, 9 y 10
const productos = [
  { id: 1, nombre: 'Laptop', precio: 1200, stock: 15, categoria: 'electrónica' },
  { id: 2, nombre: 'Mouse', precio: 25, stock: 50, categoria: 'electrónica' },
  { id: 3, nombre: 'Teclado', precio: 45, stock: 30, categoria: 'electrónica' },
  { id: 4, nombre: 'Monitor', precio: 300, stock: 20, categoria: 'electrónica' },
  { id: 5, nombre: 'Libro', precio: 15, stock: 100, categoria: 'libros' }
];

const estudiantes = [
  { id: 1, nombre: 'Ana', edad: 20, calificaciones: [8, 9, 7, 8] },
  { id: 2, nombre: 'Carlos', edad: 22, calificaciones: [6, 7, 8, 7] },
  { id: 3, nombre: 'Maria', edad: 21, calificaciones: [9, 9, 8, 10] },
  { id: 4, nombre: 'Juan', edad: 19, calificaciones: [7, 6, 5, 8] }
];

const peliculas = [
  { id: 1, titulo: 'El Padrino', año: 1972, duracion: 175, genero: 'drama', rating: 9.2 },
  { id: 2, titulo: 'Pulp Fiction', año: 1994, duracion: 154, genero: 'crimen', rating: 8.9 },
  { id: 3, titulo: 'El Señor de los Anillos', año: 2001, duracion: 178, genero: 'fantasia', rating: 8.8 },
  { id: 4, titulo: 'Interestelar', año: 2014, duracion: 169, genero: 'ciencia ficción', rating: 8.6 },
  { id: 5, titulo: 'Parásitos', año: 2019, duracion: 132, genero: 'drama', rating: 8.6 }
];

// Función auxiliar para calcular el promedio (usada en Ejercicio 9)
function calcularPromedio(calificaciones) {
  const suma = calificaciones.reduce((acc, cal) => acc + cal, 0);
  return parseFloat((suma / calificaciones.length).toFixed(2));
}

//8 - Lista de Productos
console.log('\n 8- Lista de Productos');

// 1. Usando forEach: Mostrar en consola cada producto con su nombre y precio
console.log('8.1 forEach: Nombre y Precio');
productos.forEach(producto => {
  console.log(`- ${producto.nombre}: $${producto.precio}`);
});

// 2. Usando map: Crear un array con solo los nombres de los productos
const nombresProductos = productos.map(producto => producto.nombre);
console.log('8.2 map: Solo Nombres', nombresProductos);

// 3. Usando filter: Obtener productos electrónicos con stock mayor a 20
const productosFiltrados = productos.filter(producto =>
  producto.categoria === 'electrónica' && producto.stock > 20
);
console.log('8.3 filter: Electrónicos > 20 Stock', productosFiltrados);

// 4. Usando find: Encontrar el producto con id 3
const productoId3 = productos.find(producto => producto.id === 3);
console.log('8.4 find: Producto con ID 3', productoId3);

// 5. Usando reduce: Calcular el valor total del inventario (precio * stock)
const valorTotalInventario = productos.reduce((acumulador, producto) => {
  return acumulador + (producto.precio * producto.stock);
}, 0);
console.log(`8.5 reduce: Valor Total Inventario: $${valorTotalInventario}`);

//9 - Estudiantes y Calificaciones 
console.log('\n 9- Ejercicios con estudiantes');

// 1. Usando forEach: Mostrar nombre y edad de cada estudiante
console.log('9.1 forEach: Nombre y edad');
estudiantes.forEach(estudiante => {
  console.log(`- ${estudiante.nombre}, ${estudiante.edad} años`);
});

// 2. Usando map: Crear array de objetos con nombre y promedio de calificaciones
const estudiantesConPromedio = estudiantes.map(estudiante => ({
  nombre: estudiante.nombre,
  promedio: calcularPromedio(estudiante.calificaciones)
}));
console.log('9.2 map: Nombre y promedio', estudiantesConPromedio);

// 3. Usando filter: Obtener estudiantes con promedio mayor a 7.5
const estudiantesDestacados = estudiantes.filter(estudiante => {
  return calcularPromedio(estudiante.calificaciones) > 7.5;
});
console.log('9.3 filter: Estudiantes con promedio mayor a 7.5:', estudiantesDestacados);

// 4. Usando find: Encontrar estudiante llamado 'Maria'
const estudianteMaria = estudiantes.find(estudiante => estudiante.nombre === 'Maria');
console.log('9.4 find: Estudiante "Maria"', estudianteMaria);

// 5. Usando reduce: Calcular la edad promedio de los estudiantes
const edadTotal = estudiantes.reduce((acumulador, estudiante) => acumulador + estudiante.edad, 0);
const edadPromedio = parseFloat((edadTotal / estudiantes.length).toFixed(2));
console.log(`9.5 reduce: Edad promedio de los estudiantes: ${edadPromedio} años`);

// 10 - Películas
console.log('\n 10- Ejercicios con Películas');

// 1. Usando forEach: Mostrar título y año de cada película
console.log('10.1 forEach: Título y año de cada película');
peliculas.forEach(pelicula => {
  console.log(`- ${pelicula.titulo} (${pelicula.año})`);
});

// 2. Usando map: Crear array de títulos en mayúsculas
const titulosMayusculas = peliculas.map(pelicula => pelicula.titulo.toUpperCase());
console.log('10.2 map: Títulos en Mayúsculas', titulosMayusculas);

// 3. Usando filter: Obtener películas de drama con rating mayor a 8.5
const dramasAltoRating = peliculas.filter(pelicula =>
  pelicula.genero === 'drama' && pelicula.rating > 8.5
);
console.log('10.3 filter: Dramas con más de 8.5 de rating', dramasAltoRating);

// 4. Usando find: Encontrar película estrenada en 2014
const pelicula2014 = peliculas.find(pelicula => pelicula.año === 2014);
console.log('10.4 find: La película de 2014 es:', pelicula2014);

// 5. Usando reduce: Calcular la duración total de todas las películas
const duracionTotal = peliculas.reduce((acumulador, pelicula) => acumulador + pelicula.duracion, 0);
console.log(`10.5 reduce: Duración total de todas la películas juntas: ${duracionTotal} minutos`);
