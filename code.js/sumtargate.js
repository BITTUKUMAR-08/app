function findPairs(nums, target) {
  const seen = new Set();
  const pairs = new Set();  

  for (const num of nums) {
    const complement = target - num;
    if (seen.has(complement)) {
      
      const pair = [Math.min(num, complement), Math.max(num, complement)];
      pairs.add(pair.toString()); 
    }
    seen.add(num);
  }

  
  return Array.from(pairs).map(str => str.split(",").map(Number));
}


console.log(findPairs([2, 4, 3, 5, 7, 8, 9], 10)); 

console.log(findPairs([1, 5, 7, -1, 5], 6)); 

 

