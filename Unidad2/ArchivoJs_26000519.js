alert("Conoce tu signo Zodiacal, ingresa los siguientes datos:")

var mes = parseInt(prompt("Número de mes de Nacimiento"));
var dia = parseInt(prompt("Día de Nacimiento"));

//noprotect
for(cont = 0; cont < 3; cont++){
  if(mes > 12 | dia > 31 | mes == 2 & dia == 30 | mes == 2 & dia == 31 | mes == 4 & dia == 31 | mes == 6 & dia == 31 | mes == 9 & dia == 31 | mes == 11 & dia == 31 ){
    alert("Ingrese nuevamente los datos")
  mes = parseInt(prompt("Número de mes de Nacimiento"))
  dia = parseInt(prompt("Día de Nacimiento"))
  if(cont == 2){
    alert("Fue tu último intento...")
  }}
}

switch(mes){
  case 1:
    if(dia >= 1 && dia <= 20){
    alert("CAPRICORNIO");
    }else if(dia > 20 & dia <= 31){
    alert("ACUARIO")
    }else{
      alert("DATOS INCORRECTOS")
    }
    break;
  
  case 2:
    if(dia >= 1 && dia <= 19){
    alert("ACUARIO");
    }else if(dia > 19 & dia <= 29){
    alert("PISCIS")
    }else{
      alert("DATOS INCORRECTOS")
    }
    break;
  
  case 3:
    if(dia >= 1 && dia <= 20){
    alert("PISCIS");
    }else if(dia > 20 & dia <= 31){
    alert("ARIES")
    }else{
      alert("DATOS INCORRECTOS")
    }
    break;
    
  case 4:
    if(dia >= 1 && dia <= 20){
    alert("ARIES");
    }else if(dia > 20 & dia <= 30){
    alert("TAURO")
    }else{
      alert("DATOS INCORRECTOS")
    }
    break;
    
  case 5:
    if(dia >= 1 && dia <= 20){
    alert("TAURO");
    }else  if(dia > 20 & dia <= 31){
    alert("GÉMINIS")
    }else{
      alert("DATOS INCORRECTOS")
    }
    break;
    
  case 6:
    if(dia >= 1 && dia <= 20){
    alert("GÉMINIS");
    }else if(dia > 20 & dia <= 30){
    alert("CÁNCER")
    }else{
      alert("DATOS INCORRECTOS")
    }
    break;
    
  case 7:
    if(dia >= 1 && dia <= 22){
    alert("CÁNCER");
    }else if(dia > 22 & dia <= 31){
    alert("LEO")
    }else{
      alert("DATOS INCORRECTOS")
    }
    break;
    
  case 8:
    if(dia >= 1 && dia <= 23){
    alert("LEO");
    }else if(dia > 23 & dia <= 31){
    alert("VIRGO")
    }else{
      alert("DATOS INCORRECTOS")
    }
    break;
    
  case 9:
    if(dia >= 1 && dia <= 22){
    alert("VIRGO");
    }else if(dia > 22 & dia <= 30){
    alert("LIBRA")
    }else{
      alert("DATOS INCORRECTOS")
    }
    break;
    
  case 10:
    if(dia >= 1 && dia <= 23){
    alert("LEO");
    }else if(dia > 23 & dia <= 31){
    alert("ESCORPIO")
    }else{
      alert("DATOS INCORRECTOS")
    }
    break;
    
  case 11:
    if(dia >= 1 && dia <= 22){
    alert("ESCORPIO");
    }else if(dia > 22 & dia <=30){
    alert("SAGITARIO")
    }else{
      alert("DATOS INCORRECTOS")
    }
    break;
    
  case 12:
    if(dia >= 1 && dia <= 21){
    alert("SAGITARIO");
    }else if(dia > 20 & dia <= 31){
    alert("CAPRICORNIO")
    }else{
      alert("DATOS INCORRECTOS")
    }
    break;
  default:
    alert("BYE...!!");
    break;
}