/* Question find the frequency of each element in the arr */
//let arr = [2,3,4,1,0,1,2,3,4,5,10];



/*Q:  remove duplicate from an array and print the array  

let arr = [2,3,4,1,0,1,2,3,4,5,10];
let set = new Set(arr);
let arr = [...set];


//console.log([...new set(arr)]);


/* find the frequency of all word in paragraph (only spaces, A-z $a-z letter will be there) 

const paragraph ="Hello how are you How was your day Did you eat How did you find that ";

let words = paragraph.trim().toLowerCase().split(" ");


//words = words.map(word => word.toLowerCase());
//let words= new Map();
 
let freq = {};

for (let word of words) {
  if (freq[word]) {
    freq[word]++;
  } else {
    freq[word] = 1;
  }
}


console.log(freq);



let word=listen ;
let word1=silent ;

let letter= word.trim().toLowercase().split("");
let letter1=word1.trim().toLowercase().split("");

let freq={};
for (let i=0;i<=letter.lenght;i++){
     
}  */

//======== recursion========

//print number from 1 to N

function print1toN (n) {
    
  if (n==0) return ;
  let fact =(n,n-1);
  return fact;



function printReverse(n) {
  if (n < 1) return;
  console.log(n);
  printReverse(n - 1);
}

printReverse(10);



