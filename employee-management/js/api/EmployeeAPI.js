export default class EmployeeAPI {
  static async fetchEmployees() {
    const res = await fetch('https://dummyjson.com/users?limit=100');
    const data = await res.json();
    return data.users;
  }
}

