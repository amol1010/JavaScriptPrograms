
// Map : The Map Method itreatres every element of an array and return the new array 

let mapArray=[1,2,3,4,5]

// multiply by 2 for each element 

let result = mapArray.map((num)=>num*2)
console.log(result)

// sequre the each element from given array 

let res =mapArray.map((num)=>num*num)
console.log(res);


let employees = [
    { name: "John", salary: 30000 },
    { name: "David", salary: 40000 },
    { name: "Smith", salary: 50000 }
];

// Extract only employee name 

let emp= employees.map((x)=>x.name)
console.log(emp)

// increse the salary of employee by 10%

let sal = employees.map((x)=>x.salary*1.10)
console.log(sal)

let arr = employees.map((emp)=>
    {
       return {
        name:emp.name,
        salary:emp.salary+ (emp.salary*0.10)
       }

    })

    console.log(arr)