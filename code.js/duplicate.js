function removeDuplicates(arr) {
  const seen = new Set();  
  const result = [];        

  for (const num of arr) {  
    if (!seen.has(num)) {   
      seen.add(num);        
      result.push(num);     
    }
  }
  return result;
}


console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); 
console.log(removeDuplicates([7, 7, 7, 8, 9, 8]));    
