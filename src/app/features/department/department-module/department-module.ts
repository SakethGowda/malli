import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface DepartmentOperation {
  title: string;
  route: string;
  description: string;
}

@Component({
  selector: 'app-department-module',
  imports: [CommonModule, RouterLink],
  templateUrl: './department-module.html',
  styleUrl: './department-module.css'
})
export class DepartmentModule {
  activeOperation = 'Add Department';

  operations: DepartmentOperation[] = [
    {
      title: 'Add Department',
      route: '/department-create',
      description: 'Create a department with name and description.'
    },
    {
      title: 'Get All Departments',
      route: '/department-list',
      description: 'Load every department in a table.'
    },
    {
      title: 'Get Department By ID',
      route: '/department-details',
      description: 'Search a single department using its ID.'
    },
    {
      title: 'Delete Department',
      route: '/department-delete',
      description: 'Delete an existing department by ID.'
    }
  ];

  setActiveOperation(operation: string) {
    this.activeOperation = operation;
  }
}
