function isValidJSON(text){
    try{
        JSON.parse(text);
        return true;
    } catch (err) {
        console.log(err);
        return false;
    }
}

console.log(isValidJSON('{"name": "Asha", "age": 25}'));
console.log(isValidJSON("{'name': 'Asha'}")); //property name needs to be declared surrounded by "" not ''
console.log(isValidJSON('{"name": "Asha", "age": 25,}')); //last entry cannot have a ',' after it
console.log(isValidJSON('[1, 2, 3]'));
console.log(isValidJSON('{name: "Asha"}')); //propery name need to be declared surrounded by ""