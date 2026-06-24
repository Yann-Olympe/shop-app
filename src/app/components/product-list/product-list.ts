import { Component } from '@angular/core';
import { ProductItem } from '../product-item/product-item';
import {Product} from '../../models/Product';

@Component({
  selector: 'app-product-list',
  imports: [ProductItem],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  products: Product[] = 
  [
    {id:1, name:'Robe traditionnelle',price: 2500, img:'IMG-20260623-WA0518.jpg'},
    {id:2, name:'Sac en raphia',price: 2500, img:'IMG-20260623-WA0518.jpg'},
    {id:3, name:'Sandales en cuir',price: 2500, img:'IMG-20260623-WA0518.jpg'},
    {id:4, name:'boubou homme',price: 2500, img:'IMG-20260623-WA0518.jpg'},
    {id:5, name:'bijou perle',price: 2500, img:'IMG-20260623-WA0518.jpg'},
    {id:6, name:'tissu pagne',price: 2500, img:'IMG-20260623-WA0518.jpg'},
    {id:7, name:'chapeau bamileke',price: 2500, img:'IMG-20260623-WA0518.jpg'},
    {id:8, name:'collier en bois',price: 2500, img:'IMG-20260623-WA0518.jpg'}
  ]
}
