import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
})
export class Form {
  prodForm = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(2)]),
    price: new FormControl(0, [Validators.required, Validators.min(0)]),
    imageURL: new FormControl('', [Validators.required,  Validators.pattern(/^(https?:\/\/.*)$/i),]),
    description: new FormControl('', [
      Validators.required,
    ]),
  });

  @Output() fire = new EventEmitter();

  addprod() {
    if (this.prodForm.valid) {
      let prodObj = {
        title: this.prodForm.controls.title.value,
        price: this.prodForm.controls.price.value,
        imageURL: this.prodForm.controls.imageURL.value,
        description: this.prodForm.controls.description.value,
      };
      this.fire.emit(prodObj);
      // this.prodForm.reset();//////
    } 
  }

  get titleValid(){
    return this.prodForm.controls.title
  }
  get priceValid(){
    return this.prodForm.controls.price
  }
  get imagValid(){
    return this.prodForm.controls.imageURL
  }
  get descValid(){
    return this.prodForm.controls.description
  }

}
