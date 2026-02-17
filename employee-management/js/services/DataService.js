import EmployeeAPI from '../api/EmployeeAPI.js';
import EmployeeCollection from '../models/EmployeeCollection.js';
import Employee from '../models/Employee.js';

export default class DataService {
  constructor() {
    this.collection = new EmployeeCollection();
  }

  async loadEmployees() {
    const data = await EmployeeAPI.fetchEmployees();
    this.collection.setEmployees(data);
    return this.collection.getAll();
  }

  getAll() {
    return this.collection.getAll();
  }

  add(employeeData) {
    const employee = new Employee(employeeData);
    this.collection.add(employee);
  }

  delete(id) {
    this.collection.delete(id);
  }

  search(term) {
    return this.collection.filter(term);
  }

  filterByDepartments(departments) {
  if (!departments.length) return this.getAll();

  return this.getAll().filter(emp =>
    departments.includes(emp.department)
  );
}

}
