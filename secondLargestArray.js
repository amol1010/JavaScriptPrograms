let arr = [10, 5, 20, 8, 20, 15];

let max=0;
let secmax=0;
arr.forEach((num)=>
    {
        if(num>max)
        {
            max=secmax;
            max=num;
        }
        else if(num>secmax && num !==max)
        {
            secmax=num
        }
        return secmax
    })

    console.log(secmax)