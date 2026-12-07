
// write down a function to swap charactor only 

function swapCharOnly(str)
{
    let arr=str.split("")
     
    let left ="0"
    let  right=str.length-1;
    while(left<right)
    {
        if(!/[a-zA-Z]/.test(arr[left]))
        {
            left++
        }
        else if(!/[a-zA-Z]/.test(arr[right]))
        {
            right--
        }
        else
        {
            let temp=arr[left]
            arr[left]=arr[right]
            arr[right]=temp
            left++
            right--
        }
    }
    return arr.join("")
}

console.log(swapCharOnly("a,b$c")) // output: "c,b$a"