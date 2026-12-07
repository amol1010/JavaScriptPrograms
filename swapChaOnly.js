
// write down a function to swap charactor only 

function swapCharOnly(str)
{
    let left ="0"
    let right = str.length-1

     let array= str.split("")
    while(left<right)
    {
        if(!(/[a-zA-Z]/.test(array[left])))
        {
            left++
        }
        else if(!(/[a-zA-Z]/.test(array[right])))
        {
            right--
        }
        else
        {
            [array[left], array[right]] = [array[right], array[left]]
            left++
            right--
        }
    }
    return array.join("")
}

console.log(swapCharOnly("a,b$c"))