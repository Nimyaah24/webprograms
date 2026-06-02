let arr = [43,65,23,10,4,9,10,6,87,10];
let num = 10;
let index = arr.indexOf(num);

for (let i = index + 1; i < arr.length; i++) {
    if(arr[i] == num)
    {
        arr.splice(i,num)
    }
    
}
for(i = 0;i < arr.length;i++)
{
    console.log(arr[i]);
    
}

