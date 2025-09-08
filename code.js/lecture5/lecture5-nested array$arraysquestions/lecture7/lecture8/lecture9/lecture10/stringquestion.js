/*   strings questions

1. given a variable name, spparated by space.
 write two function , 
 1. convert this variable name to camel case 
 2. convert this variable name to snake case  


 function toCamelCase(str) {
    let ccase
 } */




 // reverse the string

function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("hello")); // "olleh"
console.log(reverseString("JavaScript")); // "tpircSavaJ"

//time complexcity is 0(n)
// space complexity is 0(1)



// check if a string is palindrome

function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/\s+/g, "");
  let left = 0, right = cleaned.length - 1;

  while (left < right) {
    if (cleaned[left] !== cleaned[right]) return false;
    left++;
    right--;
  }
  return true;
}

console.log(isPalindrome("madam"));   // true
console.log(isPalindrome("hello"));   // false




//find the no. of word of string

function wordCount(str) {
  // trim removes leading/trailing spaces
  // split(/\s+/) splits on one or more spaces/tabs/newlines
  // filter(Boolean) removes empty values (in case of extra spaces)
  return str.trim().split(/\s+/).filter(Boolean).length;
}

// Example
console.log(wordCount("Hello world program"));        // 3
console.log(wordCount("   Hello   world   "));        // 2
console.log(wordCount("JavaScript interview tips"));  // 3
console.log(wordCount(""));                           // 0



