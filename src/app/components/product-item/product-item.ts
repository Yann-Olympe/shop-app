import { Component, Input, } from '@angular/core';
import { Product } from '../../models/Product';
import { CurrencyPipe, DatePipe, UpperCasePipe, JsonPipe } from '@angular/common'; 


@Component({
  selector: 'app-product-item',
  imports: [CurrencyPipe,
    DatePipe,       
    UpperCasePipe,
    JsonPipe,  ],
  templateUrl: './product-item.html',
  styleUrl: './product-item.css',
})
export class ProductItem {
  @Input() product_data: any;

  formatPrice(price : number): string{
    return price+'FCFA';

  }
}
