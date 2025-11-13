/*
O custo do barril será calculado por metro cúbico de volume interno útil (R$/m³) e o volume da
garrafa será calculado centímetro cúbico de volume útil (R$/m³).
Volume do cilindro (cm³): Vc=π.r
2
. Hcil, onde: r = raio da base [cm], Hcil = altura do cilindro [cm]
Volume do barril (m³): Vb = [(π . h) / 12] . (2.y
2 + z
2
), onde:
h = altura[m], y = diâmetro maior [m] e z = diâmetro menor [m]
O preço unitário do vinho em cm³ da garrafa é R$ 0.02 (dois centavos)
Custo_garrafa (R$)=Vgarrafa (cm³) * preço_unitário (R$/cm³)
Preço unitário do vinho no barril deve ser calculado sabendo que: 1 m³ = (100 cm)³ = 100 = 1.000.000
3
cm³, logo: o preço é 1.000.000 * 0.02, ou seja, R$ 20.000,00 (vinte mil) para 1 m³ de barril.
Custo_barrill (R$)=Vbarril (m³) * preço_vinho_no_barril_por_m³ (R$/m³)
*/


// volume do vinho:
function calcularVolCil(raio, alturaCil){
    return (Math.PI * raio * raio) * alturaCil
}


function calcularVolbar(altura, diametroMaior, diametroMenor){
    return ((Math.PI * altura) / 12) * (2 * diametroMaior * diametroMaior + diametroMenor * diametroMenor)
}


function calcularCustoGaf(vGarrafa, precoUni){
    return vGarrafa * precoUni
}

function calcularCustoBar(vBarril, precoVinhoBarril){
    return vBarril * precoVinhoBarril
}

let resposta = document.getElementById('resposta')

function principal(){

    // Calculo do volume do cilidro:

    let raio = Number(document.getElementById('raio').value)
    let alturaCil = Number(document.getElementById('alturaCil').value)

    // Calculo do volume do bárril:

    let altura = Number(document.getElementById('altura').value)
    let diametroMaior = Number(document.getElementById('diametroMaior').value)
    let diametroMenor = Number(document.getElementById('diametroMenor').value)

    // Calculo do custo da Garrafa de Vinho:

    let precoUni = 0.02
    let vGarrafa = calcularVolCil(raio, alturaCil)
    let custoGaf = calcularCustoGaf(vGarrafa, precoUni)
    // Calculo do custo do barril:

    let precoVinhoBarril = 20000
    let vBarril = calcularVolbar(altura, diametroMaior, diametroMenor)
    let custoBar = calcularCustoBar(vBarril, precoVinhoBarril)
    
    // Tipo de Calculo:

    let tipo = document.getElementById('tipo').value

    resposta.innerHTML = ``

    if(tipo === 'garrafa'){
        console.log(`O volume da Garrafa de Vinho por cm³ é: ${vGarrafa.toFixed(2)} cm³`)
        console.log(`O custo da Garrafa de Vinho por cm³ é: ${custoGaf.toFixed(2)} cm³`)
        resposta.innerHTML += `O volume da Garrafa de Vinho por cm³ é: ${vGarrafa.toFixed(2)} cm³ <br>`
        resposta.innerHTML += `O custo da Garrafa de Vinho por cm³ é: R$ ${custoGaf.toFixed(2)} cm³ <br>`
    }else if(tipo === 'barril'){
        console.log(`O volume do Barril por m³ é: ${vBarril.toFixed(2)} m³`)
        console.log(`O custo do Barril de Vinho por m³ é: ${custoBar.toFixed(2)} m³`)
        resposta.innerHTML += `O volume do Barril por m³ é: ${vBarril.toFixed(2)} m³ <br>`
        resposta.innerHTML += `O custo do Barril de Vinho por m³ é: R$ ${custoBar.toFixed(2)} m³ <br>`
    }else{
        console.log(`Tipo de Cálculo inválido! Tente Novamente.`)
        resposta.innerHTML += `Tipo de Cálculo inválido! Tente Novamente.`
    }
    
    
}

