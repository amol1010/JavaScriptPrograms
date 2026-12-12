let arr = [0, 1, 0, 3, 12, 0, 5];

function moveAllZeroEND(arr)
{
    let left =0;
    let right = arr.length-1
    while (left < right)
    {
        if(arr[left] !==0)
        {
            left++
        }
        else if(arr[right] ===0)
        {
            right--
        }
        else
        {
            [arr[left],arr[right]]=[arr[right],arr[left]]
            left++
            right--
        }
    }

return arr
}





console.log(moveAllZeroEND(arr));
