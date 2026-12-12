
// callback : passign one function to another function 

// forEach : forEach is an array method used to execute a callback function for every element of an array 

let numbers = [5, 10, 15, 20, 25, 30];
// print the number greater than 5 

numbers.forEach((num)=>
    {
        if(num>15)
        {
            console.log(num)
        }
    })

numbers.forEach((num,index)=>
    {
        console.log(num , index)
    })

    let employees = [
    { name: "John", salary: 30000 },
    { name: "David", salary: 40000 },
    { name: "Smith", salary: 50000 },
    { name: "Peter", salary: 25000 }
];

//Use forEach() to print only employee names whose salary is greater than 30000.

employees.forEach((emp)=>
    {
        if(emp.salary>30000)
        {
            console.log(emp.name)
        }
    })

let totalsalary=0

employees.forEach((emp)=>
    {
        totalsalary =totalsalary+ Number(emp.salary)
        
    })
    console.log(totalsalary)