function flattenOneLevel(arr) {
  const result = [];
  for (const sublist of arr) {
    result.push(...sublist);   
  }
  return result;
}


console.log(flattenOneLevel([[1, 2], [3, 4], [5], [6, 7]]));


console.log(flattenOneLevel([['a', 'b'], ['c'], ['d', 'e']]));

