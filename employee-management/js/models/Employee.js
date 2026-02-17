const DEPARTMENTS = ['IT', 'HR', 'Finance', 'Sales', 'Marketing'];
const STATUSES = ['Active', 'Inactive'];

export default class Employee {
  constructor({
    id,
    firstName,
    lastName,
    email,
    department,
    salary,
    status
  }) {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;

    this.department = department || this.getRandomDepartment();
    this.salary = salary || this.getRandomSalary();
    this.status = status || this.getRandomStatus();
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  getRandomDepartment() {
    return DEPARTMENTS[
      Math.floor(Math.random() * DEPARTMENTS.length)
    ];
  }

  getRandomSalary() {
    return Math.floor(Math.random() * 5000) + 3000;
  }

  getRandomStatus() {
    return STATUSES[
      Math.floor(Math.random() * STATUSES.length)
    ];
  }
}
