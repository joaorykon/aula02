let nome = 'Jonas' , peso = 130, altura = 1.55, imc;

imc = peso / (altura **2)
console.log(`O paciente ${nome} tem um IMC de ${imc.toFixed(1)}`)

if (imc < 18.5){
    console.log('Você está abaixo do peso!')
} else if (imc > 18.5 && imc <= 24.9){
    console.log('Seu peso está normal')
} else if (imc > 25.0 && imc <= 29.9){
    console.log('Você está com Excesso de peso')
} else if (imc > 30.0 && imc <= 34.9){
    console.log('Você está com Obesidade classe I')
} else if (imc > 35.0 && imc <= 39.9){
    console.log('Você está com Obesidade classe II')
}else{
        console.log('Você está com Obesidade classe III')
    }