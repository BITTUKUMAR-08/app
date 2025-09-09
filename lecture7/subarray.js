
/*function to calculate the maximum sum among all subarrays


let arr=[]
function maxSubarraySum(arr){
    let sum =0;
    let n=arr.length;
    let 
    for (let i=0;i<n;i++){
        let maxsub=0;
        for (let j=0;i<n;i++){
            maxsub+=
        }
    }
}



















// sum of subarray=====>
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

console.log("Sum of all subarrays of ", arr, "is", subarraySum(arr));*/








/* count all the subarrays whose sum is equal to k


const arr = [1, 2, -3, 0, 1, -1, 1];
const k = 0;

function countSubarraysWithSumK(arr, k) {
  let count = 0;
  let n = arr.length;

  for (let i = 0; i < n; i++) {
    let subSum = 0;
    for (let j = i; j < n; j++) {
      subSum += arr[j];
      if (subSum === k) {
        count++;
      }
    }
  }

  return count;
}

console.log(countSubarraysWithSumK(arr, k));*/





/* given a sum k, find the longest subarray whose sum is equal to k.  ( return the lenght of this subarray)

input=[1,2,-3,0,1,-1,1]  ,k=0
oput=6  */


/*const arr = [1, 2, -3, 0, 1, -1, 1];
const k = 0;

function largestSubarraysWithSumK(arr, k) {
  let lenght = 0;
  let n = arr.length;

  for (let i = 0; i < n; i++) {
    let subSum = 0;
    for (let j = i; j < n; j++) {
      subSum += arr[j];
      if (subSum === k) {
        lenght=Math.max(lenght,j-i+1);
        
      }
    }
  }

  return lenght;
}

console.log(largestSubarraysWithSumK(arr, k));*/




//    function to print all  subarrays of size k




