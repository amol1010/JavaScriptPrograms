// write down a function to check given string is palindrome or not

function isPalindrome(str)
{
    let result= str.split("").reverse().join("")
    return result === str ? `${str} is a palindrome` : `${str} is not a palindrome`
}

console.log(isPalindrome("nitin"))
console.log(isPalindrome("amol"))