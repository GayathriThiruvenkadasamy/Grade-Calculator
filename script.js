// let marks1 = prompt("Enter your Tamil marks","Checks");

let m1 = 80;
let m2 = 80;
let m3 = 85;
let m4 = 86;
let m5 = 87;
console.log(m1,m2,m3,m4,m5)
// console.log(marks1)
var total;
function add(m1,m2,m3,m4,m5){
    total  =m1+m2+m3+m4+m5;
}
add(m1,m2,m3,m4,m5)
console.log("The Total mark is "+total)
let average = total/5;
console.log("The average mark is "+average);

function calculateAverage(average){
if(average>=90){
    console.log("Grade A+");
}else if(average>=80 && average<=89 ){
    console.log("Grade A");
}else if(average>=70 && average<=79  ){
    console.log("Grade B");
}else if(average>=60 && average<=69 ){
    console.log("Grade C");
}else if(average>=50 && average<=59  ){
    console.log("Grade D");
}
else{
    console.log("F");
}
}
calculateAverage(average);