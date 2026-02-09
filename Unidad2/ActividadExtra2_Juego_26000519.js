//noprotect para la página JSbin
//utilicé signos de puntuación en lo que se presentaba al usuario

var azar = 0
var opcion = 0

alert("Crees poder ganarme en este JUEGO")
alert("Adivina si el número es mayor, menor o igual")


while(opcion != "2"){
alert("Yo Pensaré en un número del 1 al 9")

azar = parseInt(Math.random() * 10) + 1;

var num = parseInt(prompt("Ahora Tú dime un número del 3 al 6"))

for(var cont = 0; cont < 2; cont++){
  if(num < 1 | num > 9){
    alert("número no válido")
    num = parseInt(prompt("ingresa un número del 3 al 6"))
  }
  if(num > 6 | num < 3){
    alert("fuera de rango")
    num = parseInt(prompt("ingresa un número del 3 al 6"))
  }}

if(num <= 6 && num >= 3){
      alert("Crees que tu número es mayor, menor o igual al mío?")
       var comp = prompt("Ingresa tu respuesta")

     switch(comp){
      case "mayor":
      if(azar < num){
        alert("Elegí el "+azar+" y tú el "+num+". ¡ Adivinaste ! es Mayor")
      }else{
        alert("Elegí el "+azar+" y tú el "+num+". ¡ Perdiste ! no es mayor")
      }
      break;

      case "menor":
      if(azar > num){
        alert("Elegí el "+azar+" y tú el "+num+". Â¡ Adivinaste ! es Menor")
      }else{
        alert("Elegí­ el "+azar+" y tú el "+num+". Â¡ Perdiste ! no es menor")
      }
      break;

      case "igual":
      if(azar == num){
        alert("Elegí el "+azar+" y tu el "+num+". Â¡ Adivinaste ! son Iguales")
      }else{
        alert("Elegí­ el "+azar+" y tu el "+num+". Â¡ Perdiste ! no son iguales")
      }
      break;
      default:
      alert("No usaste las palabras clave");
      break;
     }
     }
     alert("Terminó esta RONDA")

var opcion = prompt("Deseas volver a intentarlo? (1)SI  (2)NO")
  if(opcion == "1"){
    alert("Buena Suerte !")
  }
    while(opcion != "2"){
      if(opcion != "2"){
opcion = prompt("Para Salir presiona 2")
      }
    }
    alert("Hasta Pronto !")
  }