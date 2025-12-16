import { Component } from '@angular/core';
import { Product } from '../../Product';

@Component({
  selector: 'app-data',
  templateUrl: './data.component.html',
  styleUrl: './data.component.css'
})
export class DataComponent {

  productID='101';
  productName="MacBook Retina +";
  productDescription= "Fastest, thinnest and lightweight laptop";
  price= -150000;
  qty= 100;
  isAvailable:string =this.qty>0 ? 'available':'not-available';
  shipping :string= this.price >100000 ? "green" :"red";
  canOrder :boolean =this.qty <0 ? true :false;
  orderedQty : number =0

  isMember : boolean=false;


  products:Product[]=[];
  constructor(){
  this.products[0] = new Product('s1021', 'Tata', 'Dish TV', 10, 2500);
    this.products[1] = new Product('K3023', 'Wipro', 'Blubs', 210, 300);
    this.products[2] = new Product('mp3421', 'TVS', 'Belts', 210, 5500);
    this.products[3] = new Product('tg021', 'Reliance', 'Dish TV', 50, 4500);
    this.products[4] = new Product('po432', 'ActFiber', 'Router', 60, 1400);
    this.products[5] = new Product('ji909', 'Samsung', 'Smart TV', 50, 72500);
    this.products[6] = new Product('bs654', 'LG', 'Airconditioners', 20, 52500);
    this.products[7] = new Product('vh675', 'Crompton', 'Ceiling Fans', 25,1500);
    this.products[8] = new Product('h2901','Carrier','Aircondirioners',5, 50500 );
    this.products[9] = new Product('yu721', 'Usha', 'Table fans', 40, 1200);
    this.products[10] = new Product('re454', 'One+', 'Mobiles', 50, 82500);

    console.log(this.products[0].productId)

  }
  addProduct(product: any): void {
      if (product.qty > 0) {
        product.qty--; }}

  removeProduct(product:any): void{
  if (product.qty < product.maxQty) {product.qty++;} }

  displayOrderQty() :void{ console.log(this.orderedQty)}

  placeOrder():void{ console.log("ORDER PLACED YAYYY! ");}

  decreaseOrder(): void { if (this.orderedQty> 0){this.orderedQty--;}}

  increaseOrder(): void { if (this.orderedQty < this.qty){this.orderedQty++;}
}
}
