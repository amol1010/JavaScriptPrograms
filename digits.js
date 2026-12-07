
// write down a program to check to given string contains digit or not 

function containDigit(str)
{
    let regrex=/[0-9]/

    if(regrex.test(str))
    {
        console.log("string contain digits")
    }
    else
    {
        console.log("string does not contain digits")
    }
}

containDigit("amol pawar")
containDigit("amol pawar 123")
containDigit("123456")