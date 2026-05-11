import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth/auth.service';

interface ModuleCard {
  title: string;
  route: string;
  summary: string;
  actions: string[];
  metric: string;
  accent: string;
}

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  activeModule = 'Departments';

  modules: ModuleCard[] = [
    {
      title: 'Departments',
      route: '/departments',
      summary: 'Create, view, search, and delete departments.',
      actions: ['Add', 'Get All', 'Get By ID', 'Delete'],
      metric: '4 operations',
      accent: 'blue'
    },
    {
      title: 'Roles',
      route: '/roles',
      summary: 'Create roles and manage role records by ID.',
      actions: ['Add', 'Get By ID', 'Delete'],
      metric: '3 operations',
      accent: 'green'
    },
    {
      title: 'Projects',
      route: '/projects',
      summary: 'Track projects, timelines, status, and deletion.',
      actions: ['Add', 'Get All', 'Get By ID', 'Delete'],
      metric: 'Timeline ready',
      accent: 'gold'
    },
    {
      title: 'Employees',
      route: '/employees',
      summary: 'Onboard employees, list them, search, and delete.',
      actions: ['Add', 'Get All', 'Get By ID', 'Get By Name', 'Delete'],
      metric: '5 workflows',
      accent: 'pink'
    }
  ];

  constructor(public authService: AuthService) { }

  setActiveModule(moduleName: string) {
    this.activeModule = moduleName;
  }
}
