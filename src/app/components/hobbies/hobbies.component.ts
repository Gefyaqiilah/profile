import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import hobbiesData from '../../data/hobbies.json';

export interface HobbyMedia {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  alt: string;
  caption: string;
}

export interface HobbySlide {
  id: string;
  label: string;
  note: string;
  media: HobbyMedia[];
}

@Component({
  selector: 'app-hobbies',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './hobbies.component.html',
  styleUrl: './hobbies.component.css'
})
export class HobbiesComponent {
  slides: HobbySlide[] = hobbiesData as HobbySlide[];
  activeIndex = 0;

  get activeSlide(): HobbySlide {
    return this.slides[this.activeIndex];
  }

  select(index: number) {
    this.activeIndex = (index + this.slides.length) % this.slides.length;
  }

  prev() {
    this.select(this.activeIndex - 1);
  }

  next() {
    this.select(this.activeIndex + 1);
  }
}
