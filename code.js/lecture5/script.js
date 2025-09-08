/*const value =4+("34"*"") / 17;
console.log({value});




const space="";
console.log(space*1);


//given a N*N grid ,find the primary diagonal sum

const arr =[[1,2,3,],[4,5,6],[7,8,9]];
let sum=0;
for (let i=0;i<arr.length;i++){
   sum+=arr[i][i]; 
}
console.log({sum}); // time complexity=o(n)

//secondary diagonal    ->   i+j=n-1

sum =0;
for (let i=0;i<arr.length;i++){
    sum+=arr[i][n-i-1];

}
console.log({sum});


// write a function to calculatre tghe odd -number columned column sum of matrix*/





// write a function to print the odd -numbered column element of a 2d array

const arr2=[
    [1,2,3,4,5,6],
    [2,3,4,5,8,9],
    [8,9,10,5,6,8]
];


function printoddmatrix(arr2){
    for (let i=0;i<arr2.length;i++){
        for(j=0;j<arr[i].length;j++){

        
        if (i%2 !=0){
            console.log(arr2[j]);

        }
    }
}
}
printoddmatrix(arr2);