function rotateList(arr, k) {
  const n = arr.length;
  if (n === 0) return arr;  

  k = k % n;                
  if (k < 0) k += n;        

  return arr.slice(-k).concat(arr.slice(0, n - k));
}


console.log(rotateList([1, 2, 3, 4, 5], 2));   
console.log(rotateList([10, 20, 30, 40], -1)); 
