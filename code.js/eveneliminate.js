
function removeEvensInPlace(arr) {
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] % 2 === 0) {
      arr.splice(i, 1);
    }
  }
  return arr;
}


console.log(removeEvensInPlace([1, 2, 4, 5, 6, 7])); 
console.log(removeEvensInPlace([10, 13, 15, 16]));   
