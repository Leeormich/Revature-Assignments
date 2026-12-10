function addition(a, b){
    return a + b;
}

function subtraction(a, b){
    return a - b;
}

function multiplication(a, b){
    return a * b;
}

function division(a, b){
    return a / b;
}

function calculator(a, b, callback){
    return callback(a, b);
}

console.log(calculator(5, 10, addition));
console.log(calculator(68, 22, subtraction));
console.log(calculator(3, 9, multiplication));
console.log(calculator(25, 5, division));
