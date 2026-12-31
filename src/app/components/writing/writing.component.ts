import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import writingData from '../../data/writing.json';

export interface WritingItem {
  date: string;
  title: string;
  platform: string;
  url: string;
}

@Component({
  selector: 'app-writing',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './writing.component.html',
  styleUrl: './writing.component.css'
})
export class WritingComponent {
  articles: WritingItem[] = writingData as WritingItem[];
}
