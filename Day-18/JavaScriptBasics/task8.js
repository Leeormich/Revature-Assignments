function countVowels(input){
    return input.toLowerCase().split("").filter(char => "aeiou".includes(char)).length;
}

console.log(`The number of vowels in onomonopia is: ${countVowels("onomonopia")}`);

