function recomendar(){

let promedio =
parseFloat(document.getElementById("promedio").value);

let resultado =
document.getElementById("resultado");

if(promedio >= 9){
    resultado.innerHTML =
    "Te recomendamos la Beca Académica.";
}

else if(promedio >= 8){
    resultado.innerHTML =
    "Puedes aplicar a la Beca Académica y de Apoyo.";
}

else if(promedio >= 7){
    resultado.innerHTML =
    "Te recomendamos las Becas Deportivas o Culturales.";
}

else{
    resultado.innerHTML =
    "Actualmente no cumples los requisitos.";
}

}
