function factorial(n){
    let result = 1
    for(i = 1; i <= n; i++){
        result *= i;
    }
    return result;
}

console.log(`Factorial of 8 is: ${factorial(8)}`);