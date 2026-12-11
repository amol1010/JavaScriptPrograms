
// reduce array :  it will return  single 
let numbers = [10, 20, 30, 40, 50];
//Sum of array 
let res=numbers.reduce((acc,cuu)=>
    {
       return  acc+cuu
    },0)

    console.log(res)

    // Multiplay of array 
    let numbers1 = [2, 3, 4, 5];
    let res1=numbers1.reduce((acc,cuu)=>
    {
       return  acc*cuu
    },1)

    console.log(res1)

    // find maximum value from array 

    let numbers3 = [10, 50, 20, 80, 30, 5];

    let max= numbers3.reduce((acc,cuu)=>
        {
            return acc<cuu ? cuu :acc
        },0)
console.log(max)

// find minimum value from array 
let min = numbers3.reduce((acc,cuu)=>
    {
        return acc>cuu ? cuu :acc
    })
    console.log(min)

// find second max value from array 

function secmax(arr)
{
    let max ="0"
    let secmax=""
    for(let i=0;i<arr.length;i++)
    {
        let ch=arr[i]
        if(ch>max)
        {
            secmax=max
            max=ch
        }
        else if(ch>secmax && ch!==max)
        {
            secmax = ch;
        }
    }
    return secmax
}
console.log(secmax(numbers3))