import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [NgFor],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  menuOpen = false;

  navLinks = [
    { label: 'Work', href: '#work' },
    { label: 'Writing', href: '#writing' },
    { label: 'Hobbies', href: '#hobbies' },
    { label: 'Contact me', href: '#contact' },
  ];

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }
}
