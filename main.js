/*var n1, n2, numero;
    var otroFactorial = true;

    while (otroFactorial) {
      numero = parseInt(prompt("Introduce un valor para hacerle el factorial"));
      n1 = numero;
      n2 = n1 - 1;

      while (n2 > 1) {
        n1 = n1 * n2;
        n2 = n2 - 1;
      }

      document.write("El factorial de " + numero + " es " + n1);
      document.write("<br>");
      alert("El factorial de " + numero + " es " + n1);

      otroFactorial = confirm('Dame otro numero para hacerle el factorial: ');
    }
    */


   /* function calcularFactorial() {
    let numero = parseInt(prompt("Introduce un valor para calcular su factorial"));
    let resultado = 1;
    
    for(let i = 2; i <= numero; i++) {
        resultado *= i;
    }
    
    mostrarResultado(numero, resultado);
}

function mostrarResultado(num, res) {
    document.write(`El factorial de ${num} es ${res}<br>`);
    alert(`El factorial de ${num} es ${res}`);
}

while(confirm('¿Desea calcular otro factorial?')) {
    calcularFactorial();
}*/






/*
class Nodo {
  constructor(valor) {
    this.valor = valor;
    this.izquierda = null;
    this.derecha = null;
  }
}

function buscarEnArbol(nodo, valorBuscado) {
  if (!nodo) return false;
  if (nodo.valor === valorBuscado) return true;
  return buscarEnArbol(nodo.izquierda, valorBuscado) || 
         buscarEnArbol(nodo.derecha, valorBuscado);
}

// Uso:
const raiz = new Nodo(10);
raiz.izquierda = new Nodo(5);
raiz.derecha = new Nodo(20);
raiz.izquierda.izquierda = new Nodo(3);

buscarEnArbol(raiz, 3); // true
buscarEnArbol(raiz, 99); // false
*/



/*(function() {
  const numero = parseInt(prompt("Ingresa un número para calcular su factorial:"));
  const resultado = factorial(numero);
  alert(`El factorial de ${numero} es: ${resultado}`);

  function factorial(n) {
    return n <= 1 ? 1 : n * factorial(n - 1);
  }
})();*/


/*(function() {
  // Árbol predefinido
  const arbol = {
    valor: 10,
    izquierda: { valor: 5, izquierda: { valor: 3 } },
    derecha: { valor: 20 }
  };

  const valorBuscado = parseInt(prompt("Ingresa un número para buscar en el árbol:"));
  const encontrado = buscarEnArbol(arbol, valorBuscado);
  alert(`¿${valorBuscado} existe en el árbol? ${encontrado ? '✅ Sí' : '❌ No'}`);

  function buscarEnArbol(nodo, valor) {
    if (!nodo) return false;
    return nodo.valor === valor || 
           buscarEnArbol(nodo.izquierda, valor) || 
           buscarEnArbol(nodo.derecha, valor);
  }
})();
*/