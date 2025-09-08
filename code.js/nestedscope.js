let arr =[ 1,[1,2,3],4,5,[6,95,71],80]

for (let i=0;i<arr.length;i++)
{
    if (arr[i].length!=undefined){

        for(let j=0;j<arr[i].length;j++){
            console.log(arr[i][j]);
        }
    }else {
        console.log(arr[i]);
    }
}