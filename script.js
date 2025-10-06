//findSecondLargest(arr)
//returns the second largest unique number from an array of numbers.
//Example: [4, 1, 7, 7, 3, 9] → 7.

function findLargest(arr) {
  let currentLargest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (currentLargest <= arr[i]) {
      currentLargest = arr[i];
    }
  }
  return currentLargest;
}
console.log(findLargest([4, 11, 7, 7, 3, 9]));

function findSecondLargest(arr) {
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      secondLargest = largest;
      largest = arr[i];
    } else if (arr[i] < largest && arr[i] > secondLargest) {
      secondLargest = arr[i];
    }
  }

  return secondLargest;
}

console.log(findSecondLargest([11, 11, 10])); // should be -3
const a=new Set([4, 11, 7, 7, 3, 9])
console.log(a)

const users = [
  { id: 1, name: "Alice", age: 22 },
  { id: 2, name: "Bob", age: 19 },
  { id: 3, name: "Charlie", age: 25 }
];
//Write a function to return an array of names of users who are 21 or older.

function namesOlderArray(arr){
    let temp=[]
    for(let user of users){
        if(user.age>=21 ) {
            temp.push(user.name)
       }
}
return temp

}
console.log(namesOlderArray(users))

const result = users
  .filter(user => user.age >= 21)
  .map(user => user.name);

console.log(result); // ["Alice", "Charlie"]

//Write a function isAnagram(str1, str2) that checks 
// if two strings are anagrams of each other (ignoring spaces and case).
//Example: "Listen" and "Silent" → true.

