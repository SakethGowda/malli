import { Component,ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DepartmentService } from '../../../core/services/department/department.service';

@Component({
  selector: 'app-department-deleate',
  imports: [FormsModule, CommonModule],
  templateUrl: './department-deleate.html',
  styleUrl: './department-deleate.css'
})
export class DepartmentDeleate {
  error = '';
  message = '';
  id = '';

  constructor(private departmentService: DepartmentService, private cdr: ChangeDetectorRef) { }

  deleteDepartment() {
    const departmentId = this.id.trim();

    if (!departmentId) {
      this.message = '';
      this.error = 'Department ID is required';
      return;
    }

    this.departmentService.deleteDepartment(departmentId).subscribe({
      next: () => {
        this.error = '';
        this.message = 'Department deleted successfully';
        this.id = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.message = '';
        this.error = 'Failed to delete department';
        console.log(err);
        this.cdr.detectChanges();
      }
    });
  }
}
