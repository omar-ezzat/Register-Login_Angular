import { Component } from '@angular/core';
import { Form } from '../form/form';
import { Products } from '../products/products';
import { ProdI } from '../../utils/ProdI';

@Component({
  selector: 'app-prods',
  imports: [Form, Products],
  templateUrl: './prods.html',
})
export class Prods {
  userprod: ProdI = { title: '', price: 0, imageURL: '', description: '' };

  getprod(ev: ProdI) {
    this.userprod = ev;
  }
}
