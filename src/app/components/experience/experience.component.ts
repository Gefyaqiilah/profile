import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

interface ToolGroup {
  label: string;
  items: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [NgFor],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css'
})
export class ExperienceComponent {
  toolGroups: ToolGroup[] = [
    {
      label: 'Frontend',
      items: ['Angular', 'Vue.js', 'TypeScript', 'JavaScript', 'RxJS', 'HTML & CSS', 'NgRx / Redux / Vuex'],
    },
    {
      label: 'Mobile',
      items: ['Ionic', 'Capacitor', 'Cordova', 'iOS & Android', 'App Store Deployment'],
    },
    {
      label: 'Backend',
      items: ['Node.js', 'NestJS', 'Bun', 'GraphQL', 'AWS Lambda', 'Microservices', 'REST API'],
    },
    {
      label: 'Practices',
      items: ['Vitest', 'Karma', 'Agile SDLC', 'UI/UX Implementation', 'System Analysis', 'Technical Documentation', 'Code Review'],
    },
  ];
}
