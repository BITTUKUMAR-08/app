function isMatrix (arr){
if (!Array.isArray(arr)) return false; // if arr =5; or arr ='a'
if (!Array.isArray(arr[0])) return false;
let colSize =arr[0].length;




for (let array of arr){
    if (array.lenght!= colSize) return false;
}

return true;

}

console.log()