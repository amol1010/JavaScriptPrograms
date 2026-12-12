let arr = [1, 2, 3, 4, 2, 5, 3, 6, 1];

let count={}
let duplicate=[]

function duplicateArray(arr)
{
    for(let i=0;i<arr.length;i++)
    {
        let ch=arr[i]
        if(count[ch])
        {
            count[ch]++
        }
        else
        {
            count[ch]=1;
        }
    }
    for(let key in count)
    {
        if(count[key]>1)
        {
            duplicate.push(Number(key))
        }
    }
    return duplicate
}

console.log(duplicateArray(arr))