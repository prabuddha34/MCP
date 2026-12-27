function testVal():void{
    var globalMin="Prabuddha is not Gay!";
    console.log(globalMin);
}
let val=2;
console.log(val);

const string_name="United States";

console.log(string_name);
testVal();

let userName:string="Jenny";
let userRollNumber:number=56;

console.log(userRollNumber);
console.log(userName);

const str:string="Taihiti";
const num:number=67;
const arr:string[]=["Cool","Slim-Shady","Roudy"];
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
} //used the array!
console.log(str);
console.log(userName);

function sayHelloToMe(name:string):string{
    return `${name} told that Pussy wins !`;
}

console.log(sayHelloToMe("Billy Joel"))

const objects={
   name:"Prabuddha",
    roll_Number:"23"
}
console.log(objects);

const array:number[]=[1,2,3,45];
console.log(array);
class Rectangle{
    width:number;
    height:number;
    constructor(width:number,height:number) {
        this.width = width;
        this.height=height;
    }
    area(){
        return this.width*this.height;
    }

}
const rect=new Rectangle(10,34);
console.log(rect);
console.log(rect.area());


let x=102;
console.log(typeof x);


function add(a:number, b:number):number{
    return a+b;
}
console.log(add(3,23));

//make an annomoys function
const makeTheThing=function(a:number,b:number):number{
    return a-b;
}
console.log(makeTheThing(3,4));

//now make an arrow function!

const arrowShit=(a:number, b:number)=>{
    return a*b;
}
console.log(arrowShit(4,2));

function greet(firs_name:string,last_name:string):string{

    return `First Name:${firs_name}  Last Name: ${last_name}`;
}


console.log(greet("Prabuddha","Pal"));

const gre=(a:string,b:string)=>{
    return `Welcome to ${a}  and to this ${b}`;
}

console.log(gre("Dev-Hub","SLim"));

class Calculator{
    add=(a:number,b:number):number=>a+b;
}
const cal=new Calculator();
console.log(cal.add(4,5));


const numbers=[1,2,3,4,5];
const vals=numbers.map(n=>n*n);
console.log(vals);