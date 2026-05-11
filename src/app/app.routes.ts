import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Login } from './features/auth/login/login';
import { DepartmentList } from './features/department/department-list/department-list';
import { DepartmentDetails } from './features/department/department-details/department-details';
import { DepartmentCreate } from './features/department/department-create/department-create';
import { DepartmentDeleate } from './features/department/department-deleate/department-deleate';
import { DepartmentModule } from './features/department/department-module/department-module';
import { EmployeeModule } from './features/employee/employee-module/employee-module';
import { RolesModule } from './features/roles/roles-module/roles-module';
import { ProjectsModule } from './features/projects/projects-module/projects-module';
import { authGuard } from './core/guards/auth.guard';
import { Page404 } from './features/page404/page404';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'login', component: Login },
  { path: 'departments', component: DepartmentModule, canActivate: [authGuard] },
  { path: 'department-list', component: DepartmentList, canActivate: [authGuard] },
  { path: 'department-details', component: DepartmentDetails, canActivate: [authGuard] },
  { path: 'department-create', component: DepartmentCreate, canActivate: [authGuard] },
  { path: 'department-delete', component: DepartmentDeleate, canActivate: [authGuard] },
  { path: 'employees', component: EmployeeModule, canActivate: [authGuard] },
  { path: 'roles', component: RolesModule, canActivate: [authGuard] },
  { path: 'projects', component: ProjectsModule, canActivate: [authGuard] },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', component: Page404 },
];

