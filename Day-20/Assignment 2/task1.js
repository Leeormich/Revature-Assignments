let product = { pId: 10, 
        pName: "Laptop", 
        pPrice: 1599.99, 
        pInStock: true, 
        pTags: ["electronics", "computers"], 
        pCreatedOn: new Date(), 
        discount: undefined, 
        getLabel() {
            return `${this.name} - $${this.price}`;
        }}

let productString = JSON.stringify(product);
console.log(productString);
let productStringParsed = JSON.parse(productString);
console.log(productStringParsed);

//getLabel and discount got dropped when being convereted to a JSON as discount was undefined/has no value and getLabel is a funciton rather then a data point.