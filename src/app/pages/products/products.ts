import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ProdI } from '../../utils/ProdI';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
})
export class Products implements OnChanges {
  @Input() oneprod: ProdI = {
  title:"",
  price:0,
  imageURL:"",
  description:""
};

  products: ProdI[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['oneprod'].firstChange) {
      this.products.push(this.oneprod);
      // console.log(this.products);
    }
  }
}
