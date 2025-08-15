//Day-1

//1.Remove Discontinued Products Problem:
// Expected Output: ['Laptop', 'Mobile', 'Watch']
let products = ['Laptop', 'Mobile', 'Tablet', 'Camera', 'Watch'];
products.splice(2,2);
console.log(products);

//2. Add New Students in Between Problem:
// Expected Output: ['Ali', 'Nina', 'Omar', 'Sara', 'Zoya']
let students = ['Ali', 'Sara', 'Zoya'];
students.splice(1,0,'Nina','Omar');
console.log(students);

//3. Extract Top Performers Problem:
// Expected Output: ['Zainab', 'Ali', 'Farhan']
let scores = ['Zainab', 'Ali', 'Farhan', 'Nida', 'Ayaan'];
const top3=scores.slice(0,3);
console.log(top3);

//4. Show Last 2 Days’ Sales Problem:
// Expected Output: [390, 310]
let sales = [220, 300, 280, 150, 400, 390, 310];
const lastTwoDays=sales.slice(-2);
console.log(lastTwoDays);

// 5. Get All Users Who Are Active Problem:
// Expected Output: [{name: 'Ahmed', active: true}, {name: 'John', active: true}]
let users = [
  {name: 'Ahmed', active: true},
  {name: 'Mira', active: false},
  {name: 'John', active: true},
];
const result=users.filter((user)=>{
    if(user.active===true){
        return user;
    }
});
console.log(result);

// 6. Block Short Phone Numbers Problem:
// Expected Output: ['1234567890', '9876543210']
let phoneNumbers = ['1234567890', '12345', '9876543210', '678901234'];
const shortPhone=phoneNumbers.filter((number)=>{
  if(number.length>=10){
    return number;
  }
})
console.log(shortPhone);

//7. Convert Price to With Tax Problem:
// Expected Output: [118, 236, 354]
let prices = [100, 200, 300];
const gstRate=0.18; //18%
const addTax=prices.map(price=>price*(1+gstRate));
//100 *(1+0.18)=100*1.18=118
//1+means 100% of original price
console.log(addTax);

//8. Append “.com” to Website Names Problem:
// Expected Output: ['google.com', 'amazon.com', 'microsoft.com']
let sites = ['google', 'amazon', 'microsoft'];
const Append=sites.map((site)=>{
  return site+'.com';
});
console.log(Append);

//9. Calculate Total Cart Price Problem:
// Expected Output: 2896
let cart = [499, 1299, 299, 799];
const total =cart.reduce(function(acc,curr){
  return acc+curr;
},0);
console.log(total);

//10. Count Frequency of Votes Problem:
// Expected Output: { A: 3, B: 2, C: 1 }
let votes = ['A', 'B', 'A', 'C', 'B', 'A'];
const eachCandidate=votes.reduce(function(acc,curr){
  if(acc[curr]){
    acc[curr]++;
  }else{
    acc[curr]=1
  }
  return acc;
},{});
console.log(eachCandidate);