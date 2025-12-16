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
var Product = /** @class */ (function () {
    /*
    private	pid:number;
    private	description : string;
    private	qty :number=0; */
    function Product(pid, description, _qty) {
        this.pid = pid;
        this.description = description;
        this._qty = _qty;
    }
    //{this.pid=pid;this.description=description;this.qty=qty;}
    Product.prototype.print = function () {
        console.log(this.pid);
        console.log(this.description);
        console.log(this.qty);
        return;
    };
    Object.defineProperty(Product.prototype, "qty", {
        //accessor methods/mutators/property
        get: function () { return this._qty; },
        set: function (qty) { this._qty = qty; },
        enumerable: false,
        configurable: true
    });
    Product.prototype.concats = function (a, b) {
        if (typeof a === 'number' && typeof b === 'number') {
            return a + b;
        }
        return String(a) + String(b);
    };
    return Product;
}());
var p = new Product(101, "charger", 10);
p.print();
console.log(p.concats(10, "B"));
p.qty = 52; //set property
console.log(p.qty); //get property
//p.setqty(25);
p.print();
var op = new Product(102, "chips");
//op.print();
//console.log(p.qty=30); this will giove error cuz private property is of qty
var o1p = new Product(103, "mobile");
//o1p.print();
//everything is function in js
//
//console.log(concat);
var add2 = function (a, b) {
    console.log(a + b);
};
add2(10, 10);
function powerr(n, b) {
    var power = 1;
    for (var i = 1; i <= b; i++)
        power *= n;
    return power;
}
console.log(powerr(2, 7));
var add = function () {
    console.log(10 + 20);
};
var m = add;
m();
//
var a = 10; // declaring a variable
var b; // any means inferred type
b = 'this is an inferred type';
console.log(b);
var c = true;
console.log(c);
var d = 10;
console.log(d);
var e;
console.log(e);
var f = "this is a string";
console.log(f);
var nums = [23, 32, 33, 43, 23, 56];
nums.forEach(function (num) {
    console.log(num);
});
/*

    nums.forEach((num)=>{
    num*num}.forEach((num)=>{
        console.log(num);
    });

*/
nums.map(function (num) { console.log(num * num); });
var y = 10;
if (y == 10) {
    var y_1 = 20;
}
console.error(y);
var x = 10;
if (x == 10) {
    var x = 20;
}
console.warn(x);
for (var i = 1; i <= 5; i++) {
    console.log(" i = ".concat(i));
}
