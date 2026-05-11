import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Project } from '../../../core/models/project.model';
import { ProjectService } from '../../../core/services/project/project.service';

@Component({
  selector: 'app-projects-module',
  imports: [CommonModule, FormsModule],
  templateUrl: './projects-module.html',
  styleUrl: './projects-module.css'
})
export class ProjectsModule {
  selectedOperation = 'add';
  operations = [
    {
      key: 'add',
      title: 'Add Project',
      description: 'Create a project with timeline, description, and current status.'
    },
    {
      key: 'list',
      title: 'Get All Projects',
      description: 'Review every project and its progress status.'
    },
    {
      key: 'id',
      title: 'Get Project By ID',
      description: 'Find one project using its unique project ID.'
    },
    {
      key: 'delete',
      title: 'Delete Project',
      description: 'Remove a project record that is no longer required.'
    }
  ];
  projects: Project[] = [];
  project?: Project;
  id = '';
  deleteId = '';
  message = '';
  error = '';

  projectForm: Project = {
    name: '',
    description: '',
    startDate: '',
    endDate: '',
    status: 'PLANNED'
  };

  constructor(private projectService: ProjectService, private cdr: ChangeDetectorRef) { }

  selectOperation(operation: string) {
    this.selectedOperation = operation;
    this.message = '';
    this.error = '';
  }

  createProject() {
    this.projectService.addProject(this.projectForm).subscribe({
      next: () => {
        this.message = 'Project created successfully';
        this.error = '';
        this.projectForm = {
          name: '',
          description: '',
          startDate: '',
          endDate: '',
          status: 'PLANNED'
        };
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.message = '';
        this.error = 'Failed to create project';
        console.log(err);
        this.cdr.detectChanges();
      }
    });
  }

  getAll() {
    this.projectService.getAllProjects().subscribe({
      next: (res) => {
        this.projects = res;
        this.error = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = 'Failed to load projects';
        console.log(err);
        this.cdr.detectChanges();
      }
    });
  }

  searchProject() {
    const projectId = this.id.trim();
    if (!projectId) return;

    this.projectService.getProjectById(projectId).subscribe({
      next: (res) => {
        this.project = res;
        this.error = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.project = undefined;
        this.error = 'Project not found';
        console.log(err);
        this.cdr.detectChanges();
      }
    });
  }

  deleteProject() {
    const projectId = this.deleteId.trim();
    if (!projectId) {
      this.message = '';
      this.error = 'Project ID is required';
      return;
    }

    this.projectService.deleteProject(projectId).subscribe({
      next: () => {
        this.message = 'Project deleted successfully';
        this.error = '';
        this.deleteId = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.message = '';
        this.error = 'Failed to delete project';
        console.log(err);
        this.cdr.detectChanges();
      }
    });
  }
}
