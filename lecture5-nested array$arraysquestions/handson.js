
/*Sum of all sub arrays
let arr1 = [1, 2, 3, 4, 5];
let totalsum = 0;
for (let i = 0; i < arr1.length; i++) {
    let sum = 0;
    for (let j = i; j < arr1.length; j++) {
        sum = sum + arr1[j];
        
        
        totalsum = totalsum + sum;
    }
}
console.log(totalsum);

// time complexity  ==>> o(n*n)
// space complexity ==>> o(1)



// //Ques: Given a 2d matrix, reverse each odd columns and print it
// Input =====>
// [
//   [1, 2, 3, 4, 5, 6],
//   [2, 6, 12, 43, 3, 5],
//   [8, 10, 34, 23, 12, 8],
// ]



let arr = [
    [1, 2, 3, 4, 5, 6],
    [2, 6, 12, 43, 3, 5],
    [8, 10, 34, 23, 12, 8],
];
function reverseOdd(arr) {
    
    for (let j = 0; j < arr[0].length; j++) {
        if (j % 2 == 0) continue;
        let i = 0;
        let k = arr.length - 1;
        while (i < k) {
            let temp = arr[i][j];
            arr[i][j] = arr[k][j];
            arr[k][j] = temp;
            i++;
            k--;
        }
    }
    return arr;
}

console.log(reverseOdd(arr));



// Q = delete the last element of the array
let a=[1,4,3,7,9];
a.pop()
//arr.splice(-1)
console.log({a});

//using splice()

let arr = [10, 20, 30, 40];
arr.splice(2, 1); // Removes 1 item at index 2 (which is 30)
console.log(arr); // [10, 20, 40]

//using slice()

//delete first element in array

let arr = [10, 20, 30, 40];
let newArr = arr.slice(1);
console.log(newArr); // [20, 30, 40]
console.log(arr);    // [10, 20, 30, 40] original stays same*/



//just shifyt all the element left by one index , and decrease the lenght property value by 1


/*const arr3 =[1,2,3,4,5];
console.log(arr3);
for (let i =0;i <arr3.lenght-1;i++) {
    arr3[i]=arr3[i+1];
}
arr3.lenght=arr3.lenght-1;
console.log(arr3);


//rotation array

let arr=[10,20,30,40];
console.log (arr);
for (let i=0;i<arr.length;i++){
    arr[i]=arr[i+1];

}
 /* Function to print the sum of all subarrays 
const arr = [1, 2, 3, 4];

function subarraySum (arr) {
  let sum = 0;
  let n = arr.length;

  //loop for subarrays starting from different index
  for(let i = 0; i < n; i++) {

    // for each j, it will represent a subarray starting from i and ending at j
    let subSum = 0;
    for(let j = i; j< n; j++){
      subSum += arr[j];
      sum += subSum;
    }
  }

  return sum;
}

console.log("Sum of all subarrays of ", arr, "is", subarraySum(arr));

/* ================== DELETIONS IN ARRAY */
/* Ques: delete the last element of the array */

//Using slice() -> doesn't change the array, until assigned to array itself
/*let arr1 = [1,2,3,4,5,6];
arr1 = arr1.slice(0, arr1.length - 1);
console.log({ arr1 });

//Using splice() -> changes the original array
//syntax -> splice(start, count);
arr1.splice(arr1.length - 1, 1);
console.log(arr1);

//using pop()

//By changing the length of the array
arr1.length = arr1.length - 1;
console.log("Array after decreasing the value of length property", arr1);

/* Question: Delete element from begining 
const arr2 = [10, 20, 30, 40];
console.log("Array before deletion of first element", arr2);
let z = arr2.shift();
console.log("Array after deletion of first element", arr2);
console.log({z});

//Using loops
/* just shift all the elements left by one index, and decrease the length property value by 1 */
/*const arr3 = [1,2,3,4,5];
console.log("Array before deletion of first element", arr3);
for(let i = 0; i < arr3.length - 1; i++){
  arr3[i] = arr3[i+1];
}
arr3.length = arr3.length - 1;

console.log("Array after deletion of first element", arr3); */

/* HOMEWORK */
/* Do each deletion question, and instead of deletion, do insertion */

/* ===================== ROTATIONS in Array  ========================*/
/* Q: Rotate array right (clockwise) by 1 element */ 
/* Q: Rotate array left (anti - clockwise) by 1 element */ 

/* HOMEWORK */
/* Q: Write a function to Rotate array right (clockwise) by k element */ 
/* Q: Write a function to Rotate array left (anti - clockwise) by k element */ 


//rotate array by k element clockwise


/*let arr =[1,2,3,4,5];
console.log(arr[0], arr[1])
function rotateArrayClockwise(arr, k) {
    k = k % arr.length;
    for (let j = 0; j < k; j++) {
        let copy = arr[arr.length - 1];
        for (let i = arr.length - 1; i > 0; i--) {
            arr[i] = arr[i - 1];
        }
        arr[0] = copy;
    }
    return arr;
}
let arr = [1, 2, 3, 4, 5];
let k = 8
console.log(rotateArrayClockwise(arr, k));
//TC : O(n*n)
//SC : O(1);

rotate by k element anticlockwise
 function rotateArrayAntiClockwise(arr, k) {
     k = k % arr.length;
     for (let j = 0; j < k; j++) {
         let copy = arr[0];
        for (let i = 0; i < arr.length - 1; i++) {
             arr[i] = arr[i + 1];
        }
         arr[arr.length - 1] = copy;
     }
    return arr;
}
 let arr = [1, 2, 3, 4, 5];
let k = 8
 console.log(rotateArrayAntiClockwise(arr, k));

//TC : O(n*n)
//SC : O(1);    */


for (let i =1;i<=4;i++){
    for (let j=1;j<=i;j++){
        console.log("*".repeat(i));
    }


}
let arr = [1, 2, 2, 3, 4, 4, 5];

for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[i] === arr[j]) {
      arr.splice(j, 1);
      
    }
  }
}

console.log(arr);
