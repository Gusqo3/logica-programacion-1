const prompt = require('prompt-sync')();

let a = parseFloat(prompt("Escribe el primer numero: "));
let b = parseFloat(prompt("Escribe el segundo numero: "));
let c = parseFloat(prompt("Escribe el tercer numero: "));

let num = [a, b, c];

if(a === b && b === c){
    console.log("Numbers iguales");
    /*
    document.body.innerHTML += `
    <p>Los numeros son iguales</p>
    `;
    */
} else {
    let ascend = num.sort((a, b) => a - b); //Hace el sort mediante el orden de los elementos
    let desc = ascend.toReversed(); //Hace reverse sin modificar el original

    let min = ascend[0];
    let mid = ascend[1];
    let max = ascend[2];

    console.log(`Min: ${min}`);
    console.log(`Mid: ${mid}`);
    console.log(`Max: ${max}`);

    console.log(ascend);
    console.log(desc);

    /*
    document.body.innerHTML += `
    <p>Mayor: ${max}</p>
    <p>Centro: ${mid}</p>
    <p>Menor: ${min}</p>
    <p>Ascendente: ${ascend}</p>
    <p>Descendente: ${desc}</p>
    `;
    */
}