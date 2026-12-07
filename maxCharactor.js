// Write down a function to find max charactor from string 

function maxCha(str)
{
  let count={}
  let max=0;
  let maxCh=""
  for (let i=0; i<str.length;i++)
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
  for(let ch in count)
  {
      if(count[ch]>max)
      {
          max=count[ch]
          maxCh=ch
      }
  }
  return maxCh;
}

console.log(maxCha("amol pawar"))
console.log(maxCha("abbccddeeff"))