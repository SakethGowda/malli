export interface Employee {
  id?: string;
  firstName: string;
  lastName: string;
  fullName?: string;
  email: string;
  phone?: string;
  salary?: number;
  hireDate: string;
  status: 'ACTIVE' | 'INACTIVE' | 'TERMINATED';
  departmentId: string;
  departmentName?: string;
  roleId: string;
  roleName?: string;
}

export interface EmployeePage {
  content: Employee[];
}
