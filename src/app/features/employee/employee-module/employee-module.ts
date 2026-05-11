import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../../core/models/employee.model';
import { EmployeeService } from '../../../core/services/employee/employee.service';

@Component({
  selector: 'app-employee-module',
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-module.html',
  styleUrl: './employee-module.css'
})
export class EmployeeModule {
  selectedOperation = 'add';
  operations = [
    {
      key: 'add',
      title: 'Add Employee',
      description: 'Onboard a new employee with department, role, status, and salary details.'
    },
    {
      key: 'list',
      title: 'Get All Employees',
      description: 'Load active employee records in a clean table for quick review.'
    },
    {
      key: 'id',
      title: 'Get Employee By ID',
      description: 'Find one employee using the unique employee ID.'
    },
    {
      key: 'name',
      title: 'Get Employee By Name',
      description: 'Search employees by first or last name.'
    },
    {
      key: 'delete',
      title: 'Delete Employee',
      description: 'Remove or terminate an employee record by ID.'
    }
  ];
  employees: Employee[] = [];
  employee?: Employee;
  employeeMatches: Employee[] = [];
  id = '';
  name = '';
  deleteId = '';
  message = '';
  error = '';

  employeeForm: Employee = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    salary: 0,
    hireDate: '',
    status: 'ACTIVE',
    departmentId: '',
    roleId: ''
  };

  constructor(private employeeService: EmployeeService, private cdr: ChangeDetectorRef) { }

  selectOperation(operation: string) {
    this.selectedOperation = operation;
    this.message = '';
    this.error = '';
  }

  getAll() {
    this.employeeService.getAllEmployees().subscribe({
      next: (res) => {
        this.employees = res;
        this.error = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = 'Failed to load employees';
        console.log(err);
        this.cdr.detectChanges();
      }
    });
  }

  searchById() {
    const employeeId = this.id.trim();
    if (!employeeId) return;

    this.employeeService.getEmployeeById(employeeId).subscribe({
      next: (res) => {
        this.employee = res;
        this.error = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.employee = undefined;
        this.error = 'Employee not found';
        console.log(err);
        this.cdr.detectChanges();
      }
    });
  }

  searchByName() {
    const employeeName = this.name.trim();
    if (!employeeName) return;

    this.employeeService.getEmployeeByName(employeeName).subscribe({
      next: (res) => {
        this.employeeMatches = res;
        this.error = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.employeeMatches = [];
        this.error = 'No employees found';
        console.log(err);
        this.cdr.detectChanges();
      }
    });
  }

  createEmployee() {
    this.employeeService.addEmployee(this.employeeForm).subscribe({
      next: () => {
        this.message = 'Employee created successfully';
        this.error = '';
        this.employeeForm = {
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          salary: 0,
          hireDate: '',
          status: 'ACTIVE',
          departmentId: '',
          roleId: ''
        };
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.message = '';
        this.error = 'Failed to create employee';
        console.log(err);
        this.cdr.detectChanges();
      }
    });
  }

  deleteEmployee() {
    const employeeId = this.deleteId.trim();
    if (!employeeId) {
      this.message = '';
      this.error = 'Employee ID is required';
      return;
    }

    this.employeeService.deleteEmployee(employeeId).subscribe({
      next: () => {
        this.message = 'Employee deleted successfully';
        this.error = '';
        this.deleteId = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.message = '';
        this.error = 'Failed to delete employee';
        console.log(err);
        this.cdr.detectChanges();
      }
    });
  }
}
