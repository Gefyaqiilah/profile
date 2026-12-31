import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

export interface Project {
  title: string;
  description: string;
  tags: string[];
  category: 'Web' | 'Mobile' | 'Backend';
  image?: string;
  imageAlt?: string;
  demo?: string;
  repo?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  filters = ['All', 'Web', 'Mobile', 'Backend'] as const;
  activeFilter: (typeof this.filters)[number] = 'All';

  projects: Project[] = [
    {
      title: 'AI Assistant Chat',
      description: 'System architecture and GraphQL integration for Asa Ren\'s AI assistant, keeping model responses reliable and conversational flow smooth.',
      tags: ['Node.js', 'NestJS', 'GraphQL'],
      category: 'Backend',
    },
    {
      title: 'Health Tracker Feature',
      description: 'High-volume health-tracking workflow built to ingest and render large datasets reliably under production load.',
      tags: ['Angular', 'Node.js', 'AWS Lambda'],
      category: 'Web',
    },
    {
      title: 'CRM Web Application',
      description: 'Internal customer relationship and workflow platform pairing a real-time Angular UI with a NestJS GraphQL API.',
      tags: ['Angular', 'TypeScript', 'NestJS', 'GraphQL'],
      category: 'Web',
    },
    {
      title: 'Company Profile Website',
      description: 'Fast public-facing company site built as a Vue.js single-page application integrated with a headless CMS.',
      tags: ['Vue.js', 'TypeScript', 'Headless CMS'],
      category: 'Web',
    },
    {
      title: 'Hybrid Mobile App',
      description: 'Cross-platform iOS and Android application built with Ionic and Capacitor, owned end to end through store releases.',
      tags: ['Ionic', 'Angular', 'Capacitor'],
      category: 'Mobile',
    },
    {
      title: 'Microservices Backend',
      description: 'Modular serverless backend built on AWS Lambda and GraphQL so services scale and deploy independently.',
      tags: ['Node.js', 'AWS Lambda', 'GraphQL'],
      category: 'Backend',
    },
  ];

  get filtered(): Project[] {
    if (this.activeFilter === 'All') return this.projects;
    return this.projects.filter(p => p.category === this.activeFilter);
  }

  setFilter(filter: (typeof this.filters)[number]) {
    this.activeFilter = filter;
  }
}
