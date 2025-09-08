function secondLargest(arr) {
  let first = -Infinity, second = -Infinity;

  for (const num of arr) {
    if (num > first) {
      second = first;
      first = num;
    } else if (num > second && num !== first) {
      second = num;
    }
  }

  return second === -Infinity ? null : second; 
}


console.log(secondLargest([10, 20, 4, 45, 99])); 
console.log(secondLargest([5, 5, 5, 2]));        
console.log(secondLargest([7]));                 
