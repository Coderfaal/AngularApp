
//oops
//first starting with interface

/*
interface Product{
	pid:number;
	description : string;
	qty : number;
}

//let p= Product;
let p:Product = {
pid:101,
description:"abc",
qty:10
};
console.log(p.pid);
console.log(p.description);
console.log(p.qty);
*/


class Product{
/*
private	pid:number;
private	description : string;
private	qty :number=0; */

	constructor(private pid?:number,private description?:string,private  _qty?:number){}
	//{this.pid=pid;this.description=description;this.qty=qty;}

	print():void{
	
		
		console.log(this.pid);


		console.log(this.description);
	
		console.log(this.qty);
		return;
	}
//accessor methods/mutators/property
	get qty(){ return this._qty;}
	set qty(qty:number){ this._qty =qty}






	 concats(a: number|string , b: number |string):
		 any {

		 if(typeof a==='number'&& typeof b==='number'){ return a+b;}
		 return String(a) + String (b);}

}




let p:Product= new Product(101,"charger",10);

p.print();
console.log(p.concats(10,"B"));


p.qty=52;  //set property

console.log(p.qty);   //get property


//p.setqty(25);
p.print();




















let op:Product= new Product(102,"chips");

//op.print();

//console.log(p.qty=30); this will giove error cuz private property is of qty

let o1p:Product= new Product(103 ,"mobile");

//o1p.print();



















//everything is function in js
//

//console.log(concat);

var add2=(a,b)=>{
	console.log(a+b);}

	add2(10,10);





function powerr(n,b){
let power =1;

for(var i=1;i<=b;i++)
	power*=n;

	return power;
}
console.log(powerr(2,7));


var add = function(){
console.log(10+20);

}
let m= add;
m();


//



let a : number =10;// declaring a variable

let b : any;  // any means inferred type

b='this is an inferred type';

console.log(b);

let c : boolean=true

console.log(c);
const d : any =10;
console.log(d);


let e: number;
console .log(e);

let f : string = "this is a string";
console.log(f);

let nums:number[]=[23,32,33,43,23,56];

nums.forEach((num)=>{
	console.log(num);})

/*

	nums.forEach((num)=>{
	num*num}.forEach((num)=>{
		console.log(num);
	});

*/
nums.map((num)=>{console.log(num*num)});



let y=10
if(y==10){
	let y= 20;
}
console.error(y);
var x=10;

if(x==10){
	var x=20;
}
console.warn(x);








for(var i=1;i<=5;i++){
	console.log(` i = ${i}`);
}
