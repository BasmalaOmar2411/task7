/////q1
let age = 21;
console.log(`I am ${age}years old`);
console.log("I am " + age + " years old");
///////q2
let price = "100";
let add = Number(price) + 20;
console.log((+price) + 20);
console.log(add);


////////q3
let firstName = "Ayman";
let lastName = "Said";
let fullName = firstName + " " + lastName;
console.log(fullName);

//////q4
let isStudent = true;
console.log(typeof isStudent);

//////q5
let radius = 7;
let area = 3.14 * radius ** 2 ;
// let area = 3.14 * radius * radius;
console.log(area);


///////////2q1
let  x = 15;
let y = 4;
console.log(x % y);

/////2q2
let  n = 5 ;
console.log(Math.pow(5,2));
console.log(n * n);
///////2q3
let length = 10;
let width = 5;
let preimeter = 2 * (width + length);
console.log(preimeter);

//////2q4
let minutes = 120;
let hours= minutes / 60;
console.log(hours + " hours");

////////2q5
let a=5;
let b=10;
a = a+b;
b = a-b;
a = a-b;
console.log("a =",a," b =",b )
///////3q1
console.log(10>5);
//////3q2
let num1=20;
let num2="20";
console.log(num1 == num2);
console.log(num1 === num2);
//////3q3
let temperature=30;
if(temperature>20 && temperature<40){
    console.log(true);
}else{
    console.log(false);
}

/////////3q4
let year = 2024;
if(year%4 ===0){
    console.log(true);
}else{
    console.log(false);
}
/////////3q5
let m=-5;
if(m>0){
    console.log("positive");
}else if (m<0){
    console.log("negative");
}else{
    console.log("zero");
}

///////////4q1
let personAge=22;
if(personAge >= 18){
    console.log( "You can vote");
}else{
    console.log("Too young")
}
////////////4q2
let  marks = 85;
if(marks >=90){
    console.log("grade is A");
}else if(marks >=80 && marks <=89){
    console.log("grade is B");
}else if(marks >=70 && marks <=79){
    console.log("grade is C");
}else{
    console.log("grade is F");
}
///////////4q3
let  day = 3;
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thurseday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saterday");
        break; 
    case 7:
        console.log("Sunday");
        break; 
    default:
        console.log("invalid");   
}
////////////4q4
let num =7;
if(num % 2 === 0){
    console.log("Even");
}else{
    console.log("Odd");
}
///////////4q5
let language = "JS";
if(language ===  "JS" ){
    console.log("JavaScript");
}else{
    console.log("Unknown");
}
//////////bouns
for (let number=1; number<=50; number++){
if(number % 3 === 0 && number % 5 === 0){
    console.log("FizzBuzz");
}else if(number % 5 === 0){
    console.log("Buzz");
}else if(number % 3 === 0 ){
    console.log( "Fizz");
}else{
    console.log(number);
}}