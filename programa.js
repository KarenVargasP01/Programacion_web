// crear un objeto js a partir de un objeto del DOM

//document representa todo el DOM
miDivision=document.getElementById("div1"); //con esta linea se tiene control del elemento div1
miDivision2=document.getElementById("div2");

for (a=0;a<=10;a++){
    console.log(a)
}

miDivision.textContent="Esto lo coloco desde el codigo"
miDivision2.textContent="Falso"

miboton=document.getElementById("boton1") // creacion del boton por el id

miboton.addEventListener("click", demo);

function demo(){
    alert("no mas por favor")
}
// Funcion callback --> funcion que se pasa como paramentro de otra función