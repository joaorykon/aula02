let tempo , consumoMedio , distancia , vm , consumoTotal, precoEtanol, precoGasolina

horas = 10
vm = 95
consumoMedio = 15
precoEtanol = 3.899
precoGasolina = 5.899


distancia= horas * vm
console.log(`A distancia total de viagem será de ${distancia}km `)

consumoTotal = distancia / consumoMedio 
console.log(`O consumo total em litros será de ${consumoTotal.toFixed(1)} litros`) 

console.log(`O custo para abastecer a gasolina será de ${(consumoTotal * precoGasolina).toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}`)
console.log(`O custo para abastecer o Etanol será de R$ ${(consumoTotal * precoEtanol).toLocaleString('pt-BR')}`)
