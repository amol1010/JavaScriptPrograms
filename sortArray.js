
// write down a function to sort the array by ascending order 

let arr=[5,3,7,2,8,1]

function sortAscending(arr)
{
    return arr.sort((a,b)=>a-b)
}
console.log(sortAscending(arr))


// Write down a function to decending order 

function sortDecending(arr)
{
    return arr.sort((a,b)=>b-a)
}
console.log(sortDecending(arr))