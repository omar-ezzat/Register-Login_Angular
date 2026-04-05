import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: 'home.css',
})
export class Home {
  captions: string[] = ['faling', 'mountians', 'future', 'wings'];
  images: string[] = ['images/1.png', 'images/2.png', 'images/3.png', 'images/4.png'];
  Caption: string = 'faling';
  imgScr: string = 'images/1.png';
  currentImageIndex: number = 0;
  slideShowInterval: number = 0;
  nextImage() {
    if (this.currentImageIndex < this.images.length - 1) {
      this.currentImageIndex += 1;
      this.imgScr = this.images[this.currentImageIndex];
      this.Caption = this.captions[this.currentImageIndex];
      // console.log(this.imgScr);
    }
  }

  previousImage() {
    if (this.currentImageIndex > 0) {
      this.currentImageIndex -= 1;
      this.imgScr = this.images[this.currentImageIndex];
      this.Caption = this.captions[this.currentImageIndex];
      // console.log(this.imgScr);
    }
  }

  startSlidShow() {
    if (!this.slideShowInterval) {
      this.slideShowInterval = setInterval(() => {
        this.currentImageIndex = (this.currentImageIndex + 1) % this.images.length;
        this.imgScr = this.images[this.currentImageIndex];
        this.Caption = this.captions[this.currentImageIndex];
      }, 1000);
    }
  }

  stopSlidShow() {
    clearInterval(this.slideShowInterval);
    this.slideShowInterval = 0;
  }

  dirChange(num: number, ev: any) {
    this.currentImageIndex = num;
    this.imgScr = this.images[num];
    this.Caption = this.captions[num];
  }

  get currentIndex(){
    return this.currentImageIndex
  }
}
