//Day-06

//1. Add Product to Cart
//Expected Output:
//[101, 102, 103, 104, 105]
let cart = [101, 102, 103, 104];
// Insert 105 at the end
cart.push(105);
console.log(cart);


//2. Remove Sold Out Item
// Expected Output:
//[101, 102, 104]
let newCart = [101, 102, 103, 104];
let index = newCart.indexOf(103);
if(index != -1){
    newCart.splice(index,1)
}
console.log(newCart)

//3. Insert at Specific Position
// Expected Output:
//["apple", "orange", "banana", "grapes"]
let fruits = ["apple", "orange", "grapes"];
fruits.splice(2,0,"banana");
console.log(fruits);


//4. Print All Students
//Expected Output:
// Hello, Ali!
// Hello, Zara!
// Hello, John!
let students = ["Ali", "Zara", "John"];
let eachStudent = students.forEach((student) => {
    console.log("hello, " + student + "!");
});


//5. Delete First Item from Queue
// Expected Output:
//["order2", "order3"]
let orders = ["order1", "order2", "order3"];
orders.shift();
console.log(orders);