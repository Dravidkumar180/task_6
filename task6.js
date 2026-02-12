// SECTION 1 – Array Higher Order Methods Tasks

// Task 1 – forEach() Practice

// let subjects = ["Maths", "Science", "English", "History"]
// Requirements:
// • Use forEach()
// • Print Subject 1: Maths ... Subject 4: History
// • Store result in a variable
// • Question: Why does forEach() return undefined?

// let subjects = ["Maths", "Science", "English", "History"];

// let result = "";

// subjects.forEach(function(subject, index) {
//     result += `Subject ${index + 1}: ${subject}\n`;
// });

// console.log(result);

// Task 2 – map() Practice
// let prices = [100, 200, 300, 400]
// Requirements:
// • Use map()
// • Add 10% GST
// • Return new array
// • Expected Output: [110, 220, 330, 440]

// let prices = [100, 200, 300, 400];

// let newarr = prices.map(function(price) {
//     let GST = price * 0.10;  
//     return price + GST;
// });

// console.log(newarr);


// Task 3 – filter() Practice
// let students = [
//  { name: "A", marks: 45 },
//  { name: "B", marks: 75 },
//  { name: "C", marks: 35 },
//  { name: "D", marks: 85 }
// ]
// Requirements:
// • Use filter()
// • Get students scoring above 50
// • Print filtered array

// let students = [
//  { name: "A", marks: 45 },
//  { name: "B", marks: 75 },
//  { name: "C", marks: 35 },
//  { name: "D", marks: 85 }
// ]
// let filterarr = students.filter((c,i,t)=>{
//     return c.marks>50
// })
// console.log("filtered array :-",filterarr);

// Task 4 – find() Practice
// Use same students array
// Requirements:
// • Use find()
// • Find first student scoring above 50
// • Print that object
// • Question: Difference between filter() and find()?

// let students = [
//  { name: "A", marks: 45 },
//  { name: "B", marks: 75 },
//  { name: "C", marks: 35 },
//  { name: "D", marks: 85 }
// ]
// let filterarr = students.find((c,i,t)=>{
//     return c.marks>50
// })
// console.log("filtered array :-",filterarr);

// filter :- it will check multiple item in array 
// find :- it finds only one elements 

// Task 5 – reduce() Practice
// let cart = [
//  { item: "Shirt", price: 1000 },
//  { item: "Shoes", price: 2000 },
//  { item: "Watch", price: 3000 }
// ]
// Requirements:
// • Use reduce()
// • Calculate total price
// • Bonus: Add 5% tax inside reduce()

// let cart = [
//  { item: "Shirt", price: 1000 },
//  { item: "Shoes", price: 2000 },
//  { item: "Watch", price: 3000 }
// ]

// let totalprice = cart.reduce((acc , c,i,t)=>{
//     let bonus = c.price* 0.05;
//     return acc+ c.price+ bonus;
// },0)
// console.log("total price :",totalprice);

// Task 6 – some() Practice
// let numbers = [1, 3, 5, 7, 8]
// Requirement:
// • Check if at least one number is even
// • Output: true

// let numbers = [1, 3, 5, 7, 8]
// let num = numbers.some((c,i,t)=>{
//     return c% 2 == 0;
// })
// console.log(num);

// Task 7 – every() Practice
// let ages = [22, 25, 19, 30]
// Requirement:
// • Check if all ages are above 18

// let ages = [22, 25, 19, 30]
// let age=ages.every((c,i,t)=>{
//     return ages > 18 ;
// })
// console.log(age);

// Task 8 – sort() Practice
// let salaries = [50000, 10000, 70000, 30000]
// Requirements:
// • Sort ascending
// • Sort descending
// • Explain why normal sort() fails for numbers

// let salaries = [50000, 10000, 70000, 30000]
// let sal = salaries.slice().sort((a,b)=>{
//     return a-b;
// })
// console.log("ascending:",sal);

// let salaries1 = [50000, 10000, 70000, 30000]
// let salval = salaries.slice().sort((a,b)=>{
//     return b-a;
// })
// console.log("descending:",salval);

// sort(): treats numbers like strings
// It converts numbers to strings internally
// it sorts alphabetically

// Task 9 – Array Conversion Methods
// let arr = [10, 20, 30, 40]
// Requirements:
// • Convert using toString()
// • Convert using join("-")
// • Expected Output: 10-20-30-40

// let arr = [10, 20, 30, 40]
// let strval = arr.toString()
// let joinval = arr.join("-",4)
// console.log((strval));
// console.log(joinval);

// SECTION 2 – String Methods Tasks

// Task 10 – charAt() & charCodeAt()

// let word = "Developer"
// Requirements:
// • Get character at index 4
// • Get ASCII value of character at index 4

// charAt()
// let word = "Developer";
// let char = word.charAt(4)
// console.log(char);

// charCodeAt()
// let charval = word.charCodeAt(4)
// console.log(charval);

// Task 11 – slice()
// let company = "StacklyCompany"
// Extract: Company

// let company = "StacklyCompany"
// let exc = company.slice(7,14)
// console.log(exc);

// Task 12 – Case Conversion
// let userInput = "javaScript"
// • Convert to uppercase
// • Convert to lowercase

// to uppercase
// let userInput = "javaScript"
// let user =userInput.toUpperCase()
// console.log(user);

// to lowercase
// let user1 = "javaScript";
// let useval = user1.toLowerCase()
// console.log(useval);

// Task 13 – trim()
// let email = " naveen@gmail.com "
// Remove unwanted spaces

// let email = " naveen@gmail.com "
// let trimval = email.trim()
// console.log(trimval);

// Task 14 – includes()
// let message = "Welcome to JavaScript Training"
// Check if "JavaScript" exists

// let message = "Welcome to JavaScript Training"
// let meg = message.includes("JavaScript")
// console.log(meg);

// Task 15 – split()
// let movie = "spider-man-no-way-home"
// Convert into array

// let movie = "spider-man-no-way-home"
// let arr = movie.split("-")
// console.log(arr);

// Task 16 – indexOf() & lastIndexOf()
// let text = "programming"
// • Find first index of 'm'
// • Find last index of 'm'

// let text = "programming"
// let newtext = text.indexOf("m")
// let newtext1 = text.lastIndexOf("m")

// console.log(newtext);
// console.log(newtext1);

// Task 17 – replace()
// let tech = "I love python"
// Replace python with javascript

// let tech = "I love python"
// let newtech = tech.replace("python","javascript")
// console.log(newtech);

// Task 18 – startsWith() & endsWith()
// let filename = "report.pdf"
// • Check if starts with "report"
// • Check if ends with ".pdf"

// let filename = "report.pdf"
// let newfile = filename.startsWith("report")
// let newfile1 = filename.endsWith(".pdf")
// console.log(newfile1);
// console.log(newfile);

// Task 19 – repeat()
// let star = "*"
// Print 10 stars using repeat()

// let star = "*"
// let newstar = star.repeat("10")
// console.log(newstar);


// FINAL TEAM CHALLENGE – Employee Report System

// let employees = [
//  { name: "Naveen", salary: 50000 },
//  { name: "Arun", salary: 30000 },
//  { name: "Kiran", salary: 70000 }
// ]
// Requirements:
// • Convert names to uppercase using map()
// • Filter salary > 40000
// • Find first salary > 60000
// • Calculate total salary using reduce()
// • Sort salaries descending

// let employees = [
//  { name: "Naveen", salary: 50000 },
//  { name: "Arun", salary: 30000 },
//  { name: "Kiran", salary: 70000 }
// ]

// let upperCase=employees.map(emp => ({
//     ...emp,
//     name:emp.name.toUpperCase()
// }))

// console.log(upperCase);

// let highSalary=employees.filter(emp =>emp.salary >40000);
// console.log(highSalary);

// let highSalary1 = employees.find(emp => emp.salary > 60000);
// console.log(highSalary1);

// let totalSalary = employees.reduce((total, emp) => total + emp.salary, 0);
// console.log(totalSalary);

// let Employees1 = [...employees].sort((a, b) => b.salary - a.salary);
// console.log(Employees1);









