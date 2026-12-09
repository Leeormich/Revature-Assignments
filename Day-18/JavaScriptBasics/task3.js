function largestOfThree(num1, num2, num3){
    if(num1 >= num2 && num1 >= num3){
        return num1;
    } else if (num2 >= num3){
        return num2;
    } else  {
        return num3;
    }
}

console.log(`Largest number of 2, 10, 5 is: ${largestOfThree(2,10,5)}`);