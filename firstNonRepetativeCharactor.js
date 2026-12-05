//write down a function to find first non repetative charactor from string

function firstNonRepetativeChar(str)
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
            count[ch]=1;
        }
    }
    for(let key in count)
    {
        if(count[key]===1)
        {
            return key;
        }
    }
    return null;
}

console.log(firstNonRepetativeChar("amol pawar"))
console.log(firstNonRepetativeChar("aabbccddeeff"))
console.log(firstNonRepetativeChar("aabbccddeeffg"))
console.log(firstNonRepetativeChar("aabb"))