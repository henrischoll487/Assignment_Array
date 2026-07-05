// question 1 Write a JavaScript program to sort the items of an array.

// Sample array : var arr1 = [ -3, 8, 7, 6, 5, -4, 3, 2, 1 ];

// solution1
let arr1 = [ -3, 8, 7, 6, 5, -4, 3, 2, 1 ];
arr1.sort();
console.log(arr1);

//  Question 2 Write a JavaScript program to find the sum of squares of a numerical vector. 

// solution 2
function numericalVector(a,b){
  let square = (a**2) + (b **2)
return ` ${square}`
}
console.log(numericalVector(2,4))

// Write a JavaScript program to remove duplicate items from an array (ignore case sensitivity).
//  solution
let fruitsss = ["orange", "apple", "banana", "Apple", "mango", "cashew"];

function copy (item) {
  let arr = []
  for (let i =0; i < item.length; i++) {
      let numbers = item[i].toUpperCase()


  if(!arr.includes(numbers))     {
    arr.push(numbers)
  }

  }
  return arr
}
console.log(copy(fruitsss))

//Date  5/7 2026 
// Question1                                                                                                                                                         . Sum of Arrays by Index

// There are two arrays with individual values. Write a JavaScript program to compute the sum of each individual index value in the given array.

// Sample array :

// array1 = [1,0,2,3,4];
// array2 = [3,5,6,7,8,13];

// Expected Output :

// [4, 5, 8, 10, 12, 13]


// solution 

let array1 = [1,0,2,3,4];
let array2 = [3,5,6,7,8,13];
let result = [];
for (i = 0; i< array1.length; i++){
  result.push(array1[i] + array2[i]);
  

}
console.log(result);
console.log(result.concat(array2.pop() ));

// Question 

// Imagine you have a list of user actions or bank transactions sorted chronologically (oldest to newest). You want to grab the most recent action of a specific type.

const userLogs = [
  { action: 'login', time: '09:00 AM' },
  { action: 'update_profile', time: '10:15 AM' },
  { action: 'login', time: '01:30 PM' }, { action: 'logout', time: '05:00 PM' }]

// solution 
function getLatestLogin(logs) {

    for (let i = logs.length - 1; i >= 0; i--) {

        if (logs[i].action === "login") {
            return logs[i];
        }

    }


    return null;
}

console.log(getLatestLogin(userLogs));