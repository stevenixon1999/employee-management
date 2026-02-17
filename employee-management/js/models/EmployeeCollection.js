import Employee from './Employee.js';

export default class EmployeeCollection {
  constructor() {
    this.employees = [];
  }

  setEmployees(data) {
    this.employees = data.map(emp => new Employee(emp));
  }

  add(employee) {
    this.employees.unshift(employee);
  }

  delete(id) {
    this.employees = this.employees.filter(emp => emp.id !== id);
  }

  update(updatedEmployee) {
    this.employees = this.employees.map(emp =>
      emp.id === updatedEmployee.id ? updatedEmployee : emp
    );
  }

filter(term) {
  const lower = term.toLowerCase();

  return this.employees.filter(emp =>
    emp.fullName.toLowerCase().includes(lower) ||
    emp.email.toLowerCase().includes(lower) ||
    emp.department.toLowerCase().includes(lower) ||
    emp.status.toLowerCase().includes(lower)
  );
}


  getAll() {
    return this.employees;
  }
}
