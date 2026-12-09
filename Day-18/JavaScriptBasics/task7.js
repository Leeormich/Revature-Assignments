let myArray = [12, 5, 8, 21, 3];
console.log(myArray.reduce((a, b) => a + b));
console.log(myArray.toSorted((a, b) => b - a)[0]);
console.log(myArray.filter(a => a % 2 === 0));