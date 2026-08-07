console.log("hello world");
// variable  a=10,b=20;

// var,let,const
var a=10;
var b=20; //redeclare
a=30;     //reassign

console.log(a)
 //let(allows to reassign but deny redeclare)

 let a1=10;
 //let a1=20;
 a1="20";
 console.log(a1)
 //const    (deny redeclare and reassign)
 const a2=10;
 // const a2=20;
 // a2=30;
 
// data types


// primitive( number,string,boolean,null,undefined)
// non primitive(array,object)


// number
let b1=10;

// string
let b2="hello";
b2='hello world';
b2="tamilnadu";

console.log("this number is "+b1);
console.log("this string is $(b2)");

let b3=true;

let b4 = null;
console.log(b4)

// array 

let b5 = [10,20,30,40,50 , "js", true , 100, 25[1,2,2,3,4,5]];
console.log(b5)

//object
let b6 = { id : 110, name :"tamil", salary : 1000};
console.log(typeof b6)

// hosting

 console.log(b7);
 var b7=10;
 // arrays 
  let arr1 = [10,20,30,];
 console.log(arr1[0]);
  //array length
  let arr2 = [10,20,30,40,50];
  console.log(arr2.length);
 // push
  let arr3 = [10,20,30,40,50];
  arr3.push(60);
  console.log(arr3);
  //pop
    let arr4 = [10,20,30,40,50];
    console.log(arr4.pop());
    console.log(arr4);
    //shift
    let arr5 = [10,20,30,40,50];
    console.log(arr5.shift());
    console.log(arr5);
    //unshift
    let arr6 = [10,20,30,40,50];
    console.log(arr6.unshift(60));
    console.log(arr6);
    //indexof
    let arr7 = [10,20,30,40,50];
    console.log(arr7.indexOf(30));
    //lastindexof
    let arr8 = [10,20,30,40,50,60,30];
    console.log(arr8.lastIndexOf(30));
    //includes
    let arr9 = [10,20,30,40,50];
    console.log(arr9.includes(40));
    //slice
    let arr10 = [10,20,30,40,50];
    console.log(arr10.slice(3,5));
    //splice
    let arr11 = [10,20,30,40,50];
    console.log(arr11.splice(1,1 ));
    //each
    let arr12 = [10,20,30,40,50];
    arr12.forEach((value) => {
        console.log(value);
    });
      
    //map
    let arr13 = [10,20,30,40,50];   
    let result = arr13.map((value) => {
        return value * 2;
    });
    console.log(result);

    //filter
    let arr14 = [10,20,30,40,50];
    let even = arr14.filter((value) => {
        return value % 2 === 0;
    });
    console.log(even);

    //rverse
    let arr15 = [10,20,30,40,50];
    console.log(arr15.reverse());   
    //loop
    let arr16 = [10,20,30,40,50];   
    console.log(" for loop");
    for(let i=0;i<arr16.length;i++){
        console.log(arr16[i]);
    }   
    //join
    let arr17 = [10,20,30,40,50];
    console.log(arr17.join(" "));   
    //concat
    let arr18 = [10,20,30,40,50];
    let arr19 = [60,70,80,90,100];
    console.log(arr18.concat(arr19));

    //object
    let obj1 = { id : 1, name : "tamil", salary : 1000};
    console.log(obj1.id);
    console.log(obj1.name);
    console.log(obj1.salary);

    //object methods
    let obj2 = { id : 1, name : "tamil", salary : 1000};
    console.log(Object.keys(obj2));
    console.log(Object.values(obj2));
    console.log(Object.entries(obj2));

    //string to number 
    console.log(Number("10")+ 123);

    console.log(parseInt("100.25"));

    console.log(parseFloat("100"));

    console.log(+"100"+   +150);
     
     // number to string 
     console.log(String(12345));
     let c1= 12345;
     console.log(c1.toString());


     //function normal
      function greeting(){
        console .log("than you all ...!");
      }
      greeting();
      // parameter function
      function sum(a,b){
        console .log(a+b);
      }
        sum(10,20);
         //default parameter function
        function multi(a,b=5){
            console .log(a*b);
        }   
        multi(10,20);
     //return function
     function sub(){
        return 'chennai';
     }
     console.log(`wlcome to ${sub()}`);
      function subtract(a,b){
        return a-b;
     }
     console.log(1000-subtract(100,50));
      
     let venkat = function(){
        console.log(" wlecome to tiruvannamalai");
     }
     venkat();

     let arrow = () => {
        console.log("this is the arrow function");
     }
    arrow(); 
    