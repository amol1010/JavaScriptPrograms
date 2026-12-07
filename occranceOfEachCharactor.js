// Write down a function to count the occurrence of each character in a string


function countOccurrenceEachChar(str)
{
    let count={}
    for(let i=0;i<str.length;i++)
    {
        let ch=str[i]
        if(count[ch])
        {
            count[ch]++
        }
        else
        {
            count[ch]=1
        }
    }
    return count;
}


console.log(countOccurrenceEachChar("amol pawar"))
console.log(countOccurrenceEachChar("aabbccddeeff"))
console.log(countOccurrenceEachChar(""))
console.log(countOccurrenceEachChar("aabb"))