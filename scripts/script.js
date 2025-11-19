

/*SALUD */

function clasificarPresion(){
    // if else
    let presionSistolica = parseInt(document.getElementById("inputSistolidaSalud").value);
    let presionDiastolica = parseInt(document.getElementById("inputDiastolidaSalud").value);
    let clasificacion = "";

    if (presionSistolica < 120 && presionDiastolica < 80) {
        clasificacion = "Normal";
    } else if (presionSistolica < 130 && presionDiastolica < 80) {
        clasificacion = "Elevada";
    } else if (presionSistolica < 140 || presionDiastolica < 90) {
        clasificacion = "HTA grado 1";
    } else {
        clasificacion = "HTA grado 2";
    }

    document.getElementById("resultadoPresion").innerHTML = clasificacion;
}

function calcularTemperatura(){
    // for
    let cantidadPacientes = parseInt(document.getElementById("inputCantPacientes").value);
    let sumaTemperaturas = 0;

    for(let i=1; i<=cantidadPacientes; i++){
        let temperaturaActual = parseFloat(prompt("Temperatura del paciente "+i));
        sumaTemperaturas += temperaturaActual;
    }
    document.getElementById("resultadoTemperatura").innerHTML = "Promedio: " + (sumaTemperaturas/cantidadPacientes).toFixed(2);
}

function contarFiebre(){
    // while
    let temperaturaIngresada = 0;
    let contadorFiebre = 0;
    temperaturaIngresada = parseFloat(prompt("Ingrese temperatura (0 para terminar)"));
    while(temperaturaIngresada != 0){
        if(temperaturaIngresada >= 38) contadorFiebre++;
        temperaturaIngresada = parseFloat(prompt("Ingrese temperatura (0 para terminar)"));
    }
    document.getElementById("resultadoFiebre").innerHTML = "Con fiebre: " + contadorFiebre;
}

function clasificarTriage(){
    // switch
    let codigoTriage = document.getElementById("inputCodigoTriage").value;
    let nivelTriaje = "";
    switch(codigoTriage){
        case "1": nivelTriaje="Rojo"; break;
        case "2": nivelTriaje="Amarillo"; break;
        case "3": nivelTriaje="Verde"; break;
        case "4": nivelTriaje="Azul"; break;
        default: nivelTriaje="Código inválido";
    }
    document.getElementById("resultadoTriage").innerHTML = nivelTriaje;
}

function registrarSaturacion(){
    // do while
    let valorSpO2 = "";
    let listaSaturaciones = "";
    do{
        valorSpO2 = prompt("SpO2 (escriba 'no' para terminar)");
        if(valorSpO2 !== "no") listaSaturaciones += valorSpO2 + "% - ";
    }while(valorSpO2 !== "no");

    document.getElementById("resultadoSaturacion").innerHTML = listaSaturaciones;
}

function calcularIMC() {
    let pesoKg = parseFloat(document.getElementById("inputPesoIMC").value) || 0;
    let alturaMetros = parseFloat(document.getElementById("inputAlturaIMC").value) || 0;
    let indiceIMC = alturaMetros ? pesoKg / (alturaMetros * alturaMetros) : 0;
    let resultadoIMC = "";
    if (indiceIMC < 18.5) resultadoIMC = "Bajo peso";
    else if (indiceIMC < 25) resultadoIMC = "Normal";
    else if (indiceIMC < 30) resultadoIMC = "Sobrepeso";
    else resultadoIMC = "Obesidad";

    document.getElementById("resultadoIMC").innerHTML =
        "IMC: " + indiceIMC.toFixed(2) + " → " + resultadoIMC;
}


/* AMBIENTE */

function evaluarAire(){
    //if else
    let indiceAQI = parseInt(document.getElementById("inputAQI").value);
    let calidadAire = "";

    if (indiceAQI < 50) {
        calidadAire = "Bueno";
    } else if (indiceAQI < 100) {
        calidadAire = "Moderado";
    } else if (indiceAQI < 150) {
        calidadAire = "Dañino";
    } else {
        calidadAire = "Muy dañino";
    }

    document.getElementById("resultadoAire").innerHTML = calidadAire;
}

function procesarRuido(){
    //for
    let cantidadMediciones = parseInt(document.getElementById("inputCantRuido").value);
    let sumaDecibeles = 0;
    for(let i=1; i<=cantidadMediciones; i++){
        let decibelActual = parseFloat(prompt("dB medición "+i));
        sumaDecibeles += decibelActual;
    }
    document.getElementById("resultadoRuido").innerHTML = "Promedio: "+(sumaDecibeles/cantidadMediciones).toFixed(2);
}

function identificarCalor(){
    // while
    let temperaturaRegistrada = parseFloat(prompt("Temp (0 para terminar)"));
    let contadorAlertasCalor = 0;
    while(temperaturaRegistrada != 0){
        if(temperaturaRegistrada > 45) contadorAlertasCalor++;
        temperaturaRegistrada = parseFloat(prompt("Temp (0 para terminar)"));
    }
    document.getElementById("resultadoCalor").innerHTML = "Sobre 45°C: "+contadorAlertasCalor;
}

function clasificarResiduos(){
    //switch
    let codigoResiduos = document.getElementById("inputCodigoResiduos").value;
    let tipoResiduos = "";
    switch(codigoResiduos){
        case "1": tipoResiduos="Orgánico"; break;
        case "2": tipoResiduos="Plástico"; break;
        case "3": tipoResiduos="Papel/cartón"; break;
        case "4": tipoResiduos="Vidrio"; break;
        default: tipoResiduos="Inválido";
    }
    document.getElementById("resultadoResiduos").innerHTML = tipoResiduos;
}

function monitorizarRio(){
    //do while
    let nivelRio = "";
    let registrosNivel = "";
    do{
        nivelRio = prompt("Nivel del río (m) o 'no'");
        if(nivelRio !== "no"){
            if(parseFloat(nivelRio) > 3) registrosNivel += nivelRio+" m (ALERTA!)<br>";
            else registrosNivel += nivelRio+" m<br>";
        }
    }while(nivelRio !== "no");

    document.getElementById("resultadoRio").innerHTML = registrosNivel;
}
function calcularReciclaje(){
    let total = parseFloat(document.getElementById("inputTotalResiduos").value) || 0;
    let reciclables = parseFloat(document.getElementById("inputReciclables").value) || 0;
    if (reciclables > total) reciclables = total;
    let porcentaje = total ? (reciclables / total) * 100 : 0;
    let recomendacion = porcentaje < 20 ? "Bajo reciclaje — fomentar separación en origen." : porcentaje < 50 ? "Reciclaje moderado — mejorar puntos de acopio." : "Buen porcentaje de reciclaje — mantener prácticas.";
    document.getElementById("resultadoReciclaje").innerHTML = porcentaje.toFixed(2) + "% — " + recomendacion;
}


/*  ASTRONOMÍA */

function evaluarBrillo(){
    //if else
    let magnitudEstelar = parseFloat(document.getElementById("inputMagnitud").value);
    let clasificacionBrillo = "";

    if (magnitudEstelar < 1) {
        clasificacionBrillo = "Extremadamente brillante";
    } else if (magnitudEstelar < 2) {
        clasificacionBrillo = "Muy brillante";
    } else if (magnitudEstelar < 4) {
        clasificacionBrillo = "Brillante";
    } else if (magnitudEstelar < 6) {
        clasificacionBrillo = "Débil";
    } else {
        clasificacionBrillo = "No visible";
    }

    document.getElementById("resultadoBrillo").innerHTML = clasificacionBrillo;
}

function procesarDistancias(){
    // for
    let cantidadDistancias = parseInt(document.getElementById("inputCantDistancias").value);
    let sumaDistancias = 0;
    for(let i=1; i<=cantidadDistancias; i++){
        let distanciaActual = parseFloat(prompt("Distancia en millones de km "+i));
        sumaDistancias += distanciaActual;
    }
    document.getElementById("resultadoDistancias").innerHTML = "Promedio: "+(sumaDistancias/cantidadDistancias).toFixed(2)+" millones km";
}

function registrarCrateres(){
    //while
    let diametroCrater = parseFloat(prompt("Diámetro (0 para terminar)"));
    let contadorCrateres = 0;
    while(diametroCrater != 0){
        if(diametroCrater > 50) contadorCrateres++;
        diametroCrater = parseFloat(prompt("Diámetro (0 para terminar)"));
    }
    document.getElementById("resultadoCrateres").innerHTML = "Cráteres >50 km: "+contadorCrateres;
}

function identificarCeleste(){
    // switch
    let codigoCuerpo = document.getElementById("inputCodigoCeleste").value;
    let nombreCeleste = "";
    switch(codigoCuerpo){
        case "1": nombreCeleste="Estrella"; break;
        case "2": nombreCeleste="Planeta"; break;
        case "3": nombreCeleste="Cometa"; break;
        case "4": nombreCeleste="Asteroide"; break;
        case "5": nombreCeleste="Galaxia"; break;
        default: nombreCeleste="Código inválido";
    }
    document.getElementById("resultadoCeleste").innerHTML = nombreCeleste;
}

function registrarLuz(){
    //do while
    let nivelIluminacion = "";
    let registrosLuz = "";
    do{
        nivelIluminacion = prompt("Lux o 'no'");
        if(nivelIluminacion !== "no"){
            if(parseFloat(nivelIluminacion) < 5) registrosLuz += nivelIluminacion+" lux (Noche profunda)<br>";
            else registrosLuz += nivelIluminacion+" lux<br>";
        }
    }while(nivelIluminacion !== "no");

    document.getElementById("resultadoLuz").innerHTML = registrosLuz;
}
function convertirKmAstronomia(){
    let km = parseFloat(document.getElementById("inputKmAstronomia").value) || 0;
    let ua = km / 149597870.7;
    let anyosLuz = km / 9.461e12;
    document.getElementById("resultadoConversionAstronomia").innerHTML = km.toLocaleString() + " km = " + ua.toFixed(6) + " UA = " + anyosLuz.toExponential(6) + " años luz";
}
function mostrarSeccion(sec){
    document.querySelectorAll("section").forEach(s => s.style.display="none");
    document.getElementById(sec).style.display="block";
}
