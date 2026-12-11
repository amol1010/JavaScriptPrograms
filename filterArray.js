
//filter : it will return new array but reduced count 

let numbers = [10, 15, 20, 25, 30, 35, 40];

//return only even values 

let even=numbers.filter((num)=>num%2===0)
console.log(even)


let employees = [
    { name: "John", salary: 30000 },
    { name: "David", salary: 45000 },
    { name: "Smith", salary: 60000 },
    { name: "Peter", salary: 25000 }
];

// return employe whose salary is more than 40K 

let emp = employees.filter((sal)=> {return sal.salary>40000})
console.log(emp)

let numbers1 = [10, 20, 30, 40, 50, 60];

// filter the number greater than 30 and less than 60 

let result =numbers1.filter((num)=>num>30 && num<60)
console.log(result)


let numbers2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// return only even numbers which is greater than 4

let res=numbers2.filter((num)=>num%2===0 && num>4)
console.log(res)