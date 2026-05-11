import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Role } from '../../../core/models/role.model';
import { RoleService } from '../../../core/services/role/role.service';

@Component({
  selector: 'app-roles-module',
  imports: [CommonModule, FormsModule],
  templateUrl: './roles-module.html',
  styleUrl: './roles-module.css'
})
export class RolesModule {
  selectedOperation = 'add';
  operations = [
    {
      key: 'add',
      title: 'Add Role',
      description: 'Create a role with name, description, and seniority level.'
    },
    {
      key: 'id',
      title: 'Get Role By ID',
      description: 'View one role record using its unique ID.'
    },
    {
      key: 'delete',
      title: 'Delete Role',
      description: 'Remove a role record when it is no longer needed.'
    }
  ];
  role?: Role;
  id = '';
  deleteId = '';
  message = '';
  error = '';

  roleForm: Role = {
    name: '',
    description: '',
    level: 1
  };

  constructor(private roleService: RoleService, private cdr: ChangeDetectorRef) { }

  selectOperation(operation: string) {
    this.selectedOperation = operation;
    this.message = '';
    this.error = '';
  }

  createRole() {
    this.roleService.addRole(this.roleForm).subscribe({
      next: () => {
        this.message = 'Role created successfully';
        this.error = '';
        this.roleForm = {
          name: '',
          description: '',
          level: 1
        };
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.message = '';
        this.error = 'Failed to create role';
        console.log(err);
        this.cdr.detectChanges();
      }
    });
  }

  searchRole() {
    const roleId = this.id.trim();
    if (!roleId) return;

    this.roleService.getRoleById(roleId).subscribe({
      next: (res) => {
        this.role = res;
        this.error = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.role = undefined;
        this.error = 'Role not found';
        console.log(err);
        this.cdr.detectChanges();
      }
    });
  }

  deleteRole() {
    const roleId = this.deleteId.trim();
    if (!roleId) {
      this.message = '';
      this.error = 'Role ID is required';
      return;
    }

    this.roleService.deleteRole(roleId).subscribe({
      next: () => {
        this.message = 'Role deleted successfully';
        this.error = '';
        this.deleteId = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.message = '';
        this.error = 'Failed to delete role';
        console.log(err);
        this.cdr.detectChanges();
      }
  



    });
  }
}
