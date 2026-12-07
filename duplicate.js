
//Write a program to print the duplicate charactor from string 

function printDuplicateChar(str)
{
    let count={}
    for(let i=0;i<str.length;i++)
    {
        let ch=str[i]
        if(ch==" ")
        {
            continue
        }

        if(count[ch])
        {
            count[ch]++
        }
        else
        {
            count[ch]=1
        }
    }
    for(let key in count)
    {
        if(count[key]>1)
        {
            console.log(key+count[key])
            console.log(key)
        }
    }
}

printDuplicateChar("java Script Programming")