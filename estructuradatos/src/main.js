const Stack = require("./stack/stack");
const Queue = require("./queue/queue");
const List = require("./list/Simple/singly_linked_list");
const Dlist = require("./list/doubles/double_linked_list");
const arbolbinario = require("./tree/BinaryTree/binaryTree");
const ArbolBinarioBusqueda = require("./tree/BinaryTreeSearch/treeABB");
const NodoABB = require("./tree/BinaryTreeSearch/nodoABB");
const ArbolBinarioBusquedaBalanceado = require("./tree/BinaryTreeSearchBalanced/treeAVL");
const ArbolBinario = require("./tree/BinaryTree/binaryTree");



console.log("================================== Arboles de desiciones para la clasificacion de objetos ===========================");

const miArbol = new arbolbinario(); // Se crea la instacnia del nuevo arbol
miArbol.insertarRaiz("¿Es rojo?")// Nivel 1 que es la raiz 
const nodoRaiz = miArbol.raiz; // se guarda la referncia a la raiz 
// Nivel 2 
// (Izquierda = si) (Derecha = no)
miArbol.insertaHijoIzquierdo(nodoRaiz, "¿Es redondo?");
miArbol.insertaHijoDerecho(nodoRaiz, "¿Es largo?")

// Se guarda la referencia de estos nuevos nodos 
const nodoPreguntaRedondo = nodoRaiz.izquierda;
const nodoPreguntaLargo = nodoRaiz.derecha
// Nivel 3
// Rama del si 
miArbol.insertaHijoIzquierdo(nodoPreguntaRedondo, "Manzana"); // si es redonda 
miArbol.insertaHijoDerecho(nodoPreguntaRedondo, "Fresa"); //no es redonda 
//Rama del no 
miArbol.insertaHijoIzquierdo(nodoPreguntaLargo, "Platano"); // si es largo
miArbol.insertaHijoDerecho(nodoPreguntaLargo, "JUva"); // no es largo

//Recibe el arbol y las respuestas 
function adivinarFrutas(arbol, respuestas) {
  let nodoActual = arbol.raiz;
  let i = 0 // indice para recorrer las respuestas.
  console.log(`\n Iniciando test...... :v........espere ........[${respuestas}]`);
  //Recorremos mientras el nodo tenga un desendiente 
  while (nodoActual.izquierda !== null || nodoActual.derecha !== null) {
    console.log(`Pregunta: ${nodoActual.valor}`);
    let respuestaUsuario = respuestas[i]
    if (respuestaUsuario === true) {
      console.log("Respuesta: si (Izquierda)");
      nodoActual = nodoActual.izquierda
    } else {
      console.log("Respuesta: no (Derecha)");
      nodoActual = nodoActual.derecha
    }
    i++ // Para pasar a la siguiente respuesta.
  }
  // al salir del ciclo da la fruta 
  console.log(`La fruta es: ${nodoActual.valor}`);

}

// Pruebas de ejecucion 
adivinarFrutas(miArbol, [true, true]) // Manzana 
adivinarFrutas(miArbol, [true, false]) //Fresa
adivinarFrutas(miArbol, [false, true]) //Platano
adivinarFrutas(miArbol, [false, false]) //Uva

console.log("\n --Estructura de arbol--");
miArbol.mostrar()


console.log("===================== Ejercicio2:  Evaluacion de expresiones booolenas===========================");

// creamos la clase especifica para evaluar las expresiones
class ArbolExpresionB extends ArbolBinario {
  // metodo que llama al usuario 
  evaluar() {
    if (!this.raiz) return null
    return this.evaluarR(this.raiz)
  }


  evaluarR(nodo) {

    if (nodo.valor === true || nodo.valor === false) { //Si el nodpo es un booleano devolvemos el valor correspondiente. 
      return nodo.valor
    }
    // Si es un operador evaluamos a sus hijos 
    if (nodo.valor === "AND") {
      return this.evaluarR(nodo.izquierda) && this.evaluarR(nodo.derecha); // ambos lados deben ser verdaderos 
    }

    if (nodo.valor === "OR") {
      return this.evaluarR(nodo.izquierda) || this.evaluarR(nodo.derecha) // al menos uno de las condiciones debe de ser verdadera 
    }


    if (nodo.valor === "NOT") {
      return !this.evaluarR(nodo.izquierda); // Invierte el valor del hijo
    }

    return null // por si hay algun dato invalido retorna null
  }
}


const arbol1 = new ArbolExpresionB() // Instaciamos un nuevo arbol

arbol1.insertarRaiz("OR") //El or es el que une tosdo el arbol y se inserta en la raiz 
// Lado izquierdo del or 
arbol1.insertaHijoIzquierdo(arbol1.raiz, "AND")
let nodoAnd = arbol1.raiz.izquierda
arbol1.insertaHijoIzquierdo(nodoAnd, true)
arbol1.insertaHijoDerecho(nodoAnd, false)

// Lado derecho del or 
arbol1.insertaHijoDerecho(arbol1.raiz, true)
//  evaluamos 
console.log("Resultado:", arbol1.evaluar());
console.log("-----------------------\n");



const arbol2 = new ArbolExpresionB()

arbol2.insertarRaiz("AND")

arbol2.insertaHijoIzquierdo(arbol2.raiz, "OR");
let nodoOr = arbol2.raiz.izquierda
arbol2.insertaHijoIzquierdo(nodoOr, true)
arbol2.insertaHijoDerecho(nodoOr, false)

arbol2.insertaHijoDerecho(arbol2.raiz, "NOT")
let nodoNot = arbol2.raiz.derecha
arbol2.insertaHijoIzquierdo(nodoNot, false)

console.log("Resultado", arbol2.evaluar());
console.log("=================================================================================================");


console.log("=======================================================3 Ejercicio Arbol Binario de Busqueda para Inventario de Productos.=========================== ");

// se crea la clase producto lo que se va a guardar en cada nodo
class Producto {
  constructor(id, nombre, precio) {
    this.id = id
    this.nombre = nombre
    this.precio = precio
  }
}
// se crea la clase y esta hereda de arbol binario de busqueda 
class ArbolInventario extends ArbolBinarioBusqueda {
  // agregamos el metodo insertar para que podamos comparar por id 
  insertar(producto) {
    if (this.raiz === null) {
      this.raiz = new NodoABB(producto)
    } else {
      this._insertarNodoIventario(this.raiz, producto)
    }
  }

  // Se agrega metodo para acceder a id
  _insertarNodoIventario(nodo, producto) {
    if (producto.id < nodo.valor.id) {
      if (nodo.izquierda === null) {
        nodo.izquierda = new NodoABB(producto)
      } else {
        this._insertarNodoIventario(nodo.izquierda, producto)
      }
    } else if (producto.id > nodo.valor.id) {
      if (nodo.derecha === null) {
        nodo.derecha = new NodoABB(producto)
      } else {
        this._insertarNodoIventario(nodo.derecha, producto)
      }

    }
  }
// usamos este metodo para comparar por id
  buscar(id) {
    return this._insertarNodoIventario(this.raiz, id)
  }

  _buscarNodoInventario(nodo, id) {
    if (nodo === null) return null
    if (id === nodo.valor.id) return nodo.valor

    if (id < nodo.valor.id) {
      return this._buscarNodoInventario(nodo.izquierda, id)
    } else {
      return this._buscarNodoInventario(nodo.derecha, id)
    }

  }
  // Implementamos el metodo eliminar 
  _eliminarNodo(id) {
    this.raiz = this._eliminarNodo(this.raiz, id)
  }
  _eliminarNodo(nodo, id) {
    if (nodo === null) return null
    if (id < nodo.valor.id) {
      nodo.izquierda = this._eliminarNodo(nodo.izquierda, id)
      return nodo
    } else if (id > nodo.valor.id) {
      nodo.derecha = this._eliminarNodo(nodo.derecha, id)
      return nodo
    } else {
      if (!nodo.izquierda && !nodo.derecha) return null


      if (!nodo.izquierda) return nodo.derecha
      if (!nodo.derecha) return nodo.izquierda

      let sucesor = this._encontrarMinimo(nodo.derecha)
      nodo.valor = sucesor.valor
      nodo.derecha = this._eliminarNodo(nodo.derecha, sucesor.valor.id)
    }
    return nodo
  }


  _encontrarMinimo(nodo) {
    while (nodo.izquierda !== null) nodo = nodo.izquierda
    return nodo
  }

  listarPorPrecio() {
    let listarProductos = []
    this._recolectar(this.raiz, listarProductos)
    listarProductos.sort((a, b) => a.precio - b.precio)
    console.log("Inventario ordenado");
    listarProductos.forEach(p => console.log(`$${p.precio}- ${p.nombre} (ID: ${p.id}) `));

  }

  _recolectar(nodo, lista) {
    if (nodo !== null) {
      this._recolectar(nodo.izquierda, lista)
      lista.push(nodo.valor)
      this._recolectar(nodo.derecha, lista)
    }
  }
}


const inventario = new ArbolInventario

console.log("Insertando productos");
inventario.insertar(new Producto(50, "Laptop", 15000))
inventario.insertar(new Producto(20, "Mouse", 500))
inventario.insertar(new Producto(80, "Monitor", 4000))
inventario.insertar(new Producto(10, "USB", 150))
inventario.insertar(new Producto(40, "Teclado", 1200))

inventario.listarPorPrecio()

console.log("\n ===== Buscando Producto ===");
const prod = inventario.buscar(40)
console.log(prod ? `Encontrado ${prod.nombre}` : "No se encuentra");


console.log(("\n === Eliminado Producto ====="));
inventario.eliminar(50)
inventario.listarPorPrecio()



console.log("============================================================================================");
console.log("=================================== EJERCICIO 4 ARBOL AVL PARA OPTIMIZACION DE PRIORIDADES EN SERVICIOS==========================");

// se crea la clase tarea 
class Tarea {
  constructor(id, descripcion, prioridad) {
    this.id = id
    this.descripcion = descripcion
    this.prioridad = prioridad
  }
  // Se agrega metodo para comparar
  valueOf() {
    return this.prioridad
  }
  //  se agreaga metodo para que se vea mas limpio en consola 
  texto() {
    return `[prio: ${this.prioridad}] ${this.descripcion}`
  }
}
// se crea la clase que hereda de arbol AVL
class ArbolPrioridadAVL extends ArbolAVL {
  // Se agrega el metodo para insertar tarea 
  insertarTarea(id, descripcion, prioridad) {
    const nuevaTarea = new Tarea(id, descripcion, prioridad)
    this.insertar(nuevaTarea)
  }


  // Se agrega el metodo para listar de mayor a menoir prioridad 
  listarPorPrioridad() {
    console.log("\n Tareas Pendientes ");
    this._inordenInverso(this.raiz)

  }
  // Se agreaga el metodo Inorden inverso
  _inordenInverso(nodo) {
    if (nodo !== null) {
      this._inordenInverso(nodo.derecha);
      console.log(nodo.valor.texto());
      this._inordenInverso(nodo.izquierda)

    }
  }
  // Se agrega metodo para extraer la tarea de mayor prioridad 
  extraerMayorPrioridad() {
    if (!this.raiz) return null

    const nodoMax = this._encontrarMax(this.raiz)
    const tarea = nodoMax.valor

    this.raiz = this._eliminarRec(this.raiz, tarea)

    console.log(`\n atendiendo tarea: ${tarea.descripcion}`);
    return tarea
  }
  // se agrega metodo encointrar maximo
  _encontrarMax(nodo) {
    while (nodo.derecha !== null) nodo = nodo.derecha
    return nodo
  }
  // se agrega para elimianr 
  _eliminarRec(nodo, valor) {
    if (!nodo) return null;


    if (valor < nodo.valor) {
      nodo.izquierda = this._eliminarRec(nodo.izquierda, valor);
    } else if (valor > nodo.valor) {
      nodo.derecha = this._eliminarRec(nodo.derecha, valor);
    } else {

      if (!nodo.izquierda || !nodo.derecha) {
        nodo = (nodo.izquierda) ? nodo.izquierda : nodo.derecha;
      } else {

        let temp = this._encontrarMin(nodo.derecha);
        nodo.valor = temp.valor;
        nodo.derecha = this._eliminarRec(nodo.derecha, temp.valor);
      }
    }

    if (!nodo) return nodo;


    nodo.altura = 1 + Math.max(this.altura(nodo.izquierda), this.altura(nodo.derecha));


    const balance = this.factorBalance(nodo);


    if (balance > 1 && this.factorBalance(nodo.izquierda) >= 0) {
      return this.rotarDerecha(nodo);
    }

    if (balance > 1 && this.factorBalance(nodo.izquierda) < 0) {
      nodo.izquierda = this.rotarIzquierda(nodo.izquierda);
      return this.rotarDerecha(nodo);
    }

    if (balance < -1 && this.factorBalance(nodo.derecha) <= 0) {
      return this.rotarIzquierda(nodo);
    }

    if (balance < -1 && this.factorBalance(nodo.derecha) > 0) {
      nodo.derecha = this.rotarDerecha(nodo.derecha);
      return this.rotarIzquierda(nodo);
    }

    return nodo;
  }

  _encontrarMin(nodo) {
    while (nodo.izquierda !== null) nodo = nodo.izquierda
    return nodo
  }
}


const sistema = new ArbolPrioridadAVL();

console.log("=== INICIANDO SISTEMA DE PRIORIDADES ===");

sistema.insertarTarea(1, "Error Crítico Servidor", 100);
sistema.insertarTarea(2, "Reponer tinta", 10);
sistema.insertarTarea(3, "Reunión Marketing", 50);
sistema.insertarTarea(4, "Actualizar Windows", 80);
sistema.insertarTarea(5, "Cliente VIP esperando", 95);


sistema.listarPorPrioridad();
sistema.extraerMayorPrioridad();
sistema.listarPorPrioridad();
sistema.extraerMayorPrioridad();


console.log("===================================================================================================");
console.log("============================ EJERCICO 5 ARBOL DE DEPENDECIAS DE PROYECTO ==============");




console.log("==================================================================================================");
console.log("=================================== EJERCICIO 6 CALCULO DE OPERACIONES MATEMATICAS CON ARBOLES BINARIOS. ======================= ");
// Se crea la clase que hereda de arbolbinario 
class ArbolExpresionMatematica extends ArbolBinario {

  // metodo para iniciar la evaluacion
  evaluar() {
    if (!this.raiz) return 0;
    return this._evaluarRecursivo(this.raiz);
  }

  //  metodo postorden 
  _evaluarRecursivo(nodo) {

    if (!nodo.izquierda && !nodo.derecha) {
      return nodo.valor;
    }

    // Evaluamos el nodo izquierdo
    const resultadoIzquierda = this._evaluarRecursivo(nodo.izquierda);

    // Evaluamos el nodo derecho
    const resultadoDerecha = this._evaluarRecursivo(nodo.derecha);


    switch (nodo.valor) {
      case '+': return resultadoIzquierda + resultadoDerecha;
      case '-': return resultadoIzquierda - resultadoDerecha;
      case '*': return resultadoIzquierda * resultadoDerecha;
      case '/':
        if (resultadoDerecha === 0) throw new Error("División por cero");
        return resultadoIzquierda / resultadoDerecha;
      default: return 0;
    }
  }
}



console.log("=== EJERCICIO 6: EXPRESIONES MATEMÁTICAS ===");
const arbolMat = new ArbolExpresionMatematica();
console.log("Mostrando expresión");
// Nivel Raiz 
arbolMat.insertarRaiz("*");
const nodoMultiplicar = arbolMat.raiz;
// Nivel 2 parentesis
arbolMat.insertaHijoIzquierdo(nodoMultiplicar, "+");
arbolMat.insertaHijoDerecho(nodoMultiplicar, "-");

const nodoSuma = nodoMultiplicar.izquierda;
const nodoResta = nodoMultiplicar.derecha;

// Nivel 3 del arbol
arbolMat.insertaHijoIzquierdo(nodoSuma, 3);
arbolMat.insertaHijoDerecho(nodoSuma, 5);


arbolMat.insertaHijoIzquierdo(nodoResta, 2);
arbolMat.insertaHijoDerecho(nodoResta, 4);



console.log("=============================================================================================================");
console.log("=============================================EJERCICIO 8 ARBOL DE CATEGORIA DE PRODUCTOS =================================");

// CLase apara los datos 
class CategoriaDatos {
  constructor(nombre) {
    this.nombre = nombre;
    this.productos = []; // se usa un array para la lista de productos 
  }

  agregarProd(nombre, precio) {
    this.productos.push({ nombre, precio });
  }

  texto() {
    return this.nombre;
  }
}

// creamos la clase ArbolCategorias que hereda de Arbol binario
class ArbolCategorias extends ArbolBinario {

  // Se agreaga el metodo de agregar un categoria 
  agregarSubcategoria(nombrePadre, nombreNuevaCategoria) {
    const datosNueva = new CategoriaDatos(nombreNuevaCategoria);

    // Si el arbol esta vacio se crea la raiz
    if (!this.raiz) {
      this.insertarRaiz(datosNueva);
      return;
    }


    const nodoPadre = this.buscarNodo(this.raiz, nombrePadre);

    if (!nodoPadre) {
      console.log(`Error: No encontré la categoría padre "${nombrePadre}"`);
      return;
    }


    if (nodoPadre.izquierda === null) {

      this.insertaHijoIzquierdo(nodoPadre, datosNueva);
    } else {

      let hermanoActual = nodoPadre.izquierda;
      while (hermanoActual.derecha !== null) {
        hermanoActual = hermanoActual.derecha;
      }

      this.insertaHijoDerecho(hermanoActual, datosNueva);
    }
  }

  // Se agreaga el metodo de agregar producto a la categoria existente 
  agregarProducto(nombreCategoria, nombreProd, precio) {
    const nodo = this.buscarNodo(this.raiz, nombreCategoria);
    if (nodo) {
      // nodo.valor es la instancioa de categoria 
      nodo.valor.agregarProd(nombreProd, precio);
    } else {
      console.log(`Error: Categoría "${nombreCategoria}" no existe.`);
    }
  }

  // se agreaga para buscar por nombre 
  buscarNodo(nodo, nombre) {
    if (!nodo) return null;
    if (nodo.valor.nombre === nombre) return nodo;


    let encontrado = this.buscarNodo(nodo.izquierda, nombre);
    if (encontrado) return encontrado;


    return this.buscarNodo(nodo.derecha, nombre);
  }

  // se agreaga metodo para listar
  listarInventario() {
    console.log("\n=== INVENTARIO ===");
    if (this.raiz) {
      this._imprimir(this.raiz, "");
    }
  }

  _imprimir(nodo, indentacion) {
    if (!nodo) return;


    console.log(`${indentacion} [${nodo.valor.nombre}]`);
    nodo.valor.productos.forEach(p => {
      console.log(`${indentacion}   • ${p.nombre} ($${p.precio})`);
    });

    if (nodo.izquierda) {
      this._imprimir(nodo.izquierda, indentacion + "    ");
    }


    if (nodo.derecha) {
      this._imprimir(nodo.derecha, indentacion);
    }
  }
}



const inventario1 = new ArbolCategorias();

console.log("--- Construyendo Árbol de Categorías ---");

inventario1.insertarRaiz(new CategoriaDatos("Tienda"));


inventario1.agregarSubcategoria("Tienda", "Electrónica");
inventario1.agregarSubcategoria("Tienda", "Ropa");
inventario1.agregarSubcategoria("Tienda", "Hogar");
inventario1.agregarSubcategoria("Electrónica", "Celulares");
inventario1.agregarSubcategoria("Electrónica", "Laptops");
inventario1.agregarSubcategoria("Ropa", "Hombre");
inventario1.agregarSubcategoria("Ropa", "Mujer");
inventario1.agregarProducto("Celulares", "iPhone 15", 20000);
inventario1.agregarProducto("Celulares", "Samsung S24", 18000);
inventario1.agregarProducto("Laptops", "MacBook Air", 25000);
inventario1.agregarProducto("Hombre", "Camisa Polo", 500);
inventario1.agregarProducto("Hogar", "Silla Gamer", 3500);
inventario1.listarInventario();


console.log("===========================================================================================================");
console.log("================================================== EJERCICIO 9 REGISTRO DE CONTACTOS EN UN ARBOL BINARIO DE BUSQUEDA  ");


// Se crea la clase de cotacto para guardar el objeto
class Contacto {
  constructor(nombre, telefono, email) {
    this.nombre = nombre;
    this.telefono = telefono;
    this.email = email;
  }

  toString() {
    return `${this.nombre} | ${this.telefono} | ${this.email}`;
  }
}

// Se crea la clase que va a gendar hereda de albol binario de busqueda ya que solo se agregan algunos metodos 
class ArbolAgenda extends ArbolBinarioBusqueda {

  // metodo para agregar 
  agregar(nombre, telefono, email) {
    const nuevoContacto = new Contacto(nombre, telefono, email);
    this.insertar(nuevoContacto); // se usa el metodo insertar de la clase heredada 
  }

  //metodo para comparar 
  _insertarNodo(nodo, nuevoContacto) {
    // comparamos los nombres    
    if (nuevoContacto.nombre < nodo.valor.nombre) {

      // se usa el nodo izquierdo
      if (nodo.izquierdo === null) {
        nodo.izquierdo = new NodoABB(nuevoContacto);
      } else {
        this._insertarNodo(nodo.izquierdo, nuevoContacto);
      }

    } else if (nuevoContacto.nombre > nodo.valor.nombre) {

      // Usamos el nodo derecho
      if (nodo.derecho === null) {
        nodo.derecho = new NodoABB(nuevoContacto);
      } else {
        this._insertarNodo(nodo.derecho, nuevoContacto);
      }

    } else {
      console.log(`El contacto ${nuevoContacto.nombre} ya existe.`);
    }
  }

  // agregamos el metodo de buscar contactos esto retorna el objeto 
  buscarContacto(nombre) {
    return this._buscarRecursivo(this.raiz, nombre);
  }

  _buscarRecursivo(nodo, nombre) {
    if (nodo === null) return null;

    // Comparamos nombres 
    if (nombre === nodo.valor.nombre) {
      return nodo.valor;
    }

    if (nombre < nodo.valor.nombre) {
      return this._buscarRecursivo(nodo.izquierdo, nombre);
    } else {
      return this._buscarRecursivo(nodo.derecho, nombre);
    }
  }

  //Agregamos el metotdo listar que hereda del metodo inOrden
  listar() {
    console.log("\n--- Lista de Contactos (A-Z) ---");

    const lista = this.inOrden();

    lista.forEach(contacto => {
      console.log(contacto.toString());
    });
  }
}



console.log("=== EJERCICIO 9: AGENDA DE CONTACTOS ===");
const agenda = new ArbolAgenda();


agenda.agregar("Daniela", "555-1234", "dani@mail.com");
agenda.agregar("Alberto", "555-0000", "alberto@mail.com");
agenda.agregar("Carlos", "555-9999", "carlos@mail.com");
agenda.agregar("Benito", "555-5555", "benito@gob.mx");


agenda.listar();


console.log("\n--- Buscando a 'Carlos' ---");
const encontrado = agenda.buscarContacto("Carlos");

if (encontrado) {
  console.log(" Contacto encontrado: " + encontrado.toString());
} else {
  console.log(" No encontrado");
}
console.log();
























