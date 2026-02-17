import DataService from './services/DataService.js';
import TableComponent from './components/TableComponent.js';
import SearchComponent from './components/SearchComponent.js';
import { exportJSON, exportCSV } from './utils/helpers.js';




class App {
  constructor() {
    this.dataService = new DataService();

    // DOM 
    this.modal = document.getElementById('editModal');
    this.editName = document.getElementById('editName');
    this.editEmail = document.getElementById('editEmail');
    this.editDept = document.getElementById('editDept');
    this.editSalary = document.getElementById('editSalary');
    this.editStatus = document.getElementById('editStatus');
    this.saveBtn = document.getElementById('saveBtn');
    this.cancelBtn = document.getElementById('cancelBtn');
    this.addEmployeeBtn = document.getElementById('addEmployeeBtn');
    this.exportJSONBtn = document.getElementById('exportJSONBtn');
    this.exportCSVBtn = document.getElementById('exportCSVBtn');
    this.selectedDepartments = [];
    this.initDepartmentFilters();
    this.currentEditId = null;


    // Table Component
    this.table = new TableComponent(
      document.querySelector('.list-wrap'),
      {
        onEdit: (id) => this.handleEdit(id),
        onDelete: (id) => this.handleDelete(id)
      }
    );

    // Search Component
    this.search = new SearchComponent(
      document.getElementById('searchInput'),
      (term) => this.handleSearch(term)
    );

    this.initMenu();
    this.initModalEvents();
    this.initExportEvents();
  }

  async init() {
    const users = await this.dataService.loadEmployees();
    this.table.render(users);
  }

    //Menu

  initMenu() {
    const menus = document.querySelector('.main-wrap .left-wrap .tile-wraps');
    const tiles = document.querySelectorAll('.tile');
    const sections = document.querySelectorAll('.menu-data');

    menus.addEventListener('click', (event) => {
      const ele = event.target.closest('.tile');
      if (!ele) return;

      const sectionName = ele.getAttribute('data-section');

      tiles.forEach(tile => tile.classList.remove('active'));
      sections.forEach(section => section.classList.remove('active'));

      ele.classList.add('active');
      document
        .querySelector(`.${sectionName}-section`)
        .classList.add('active');
    });
  }

  // Search 

 handleSearch(term) {
  this.searchTerm = term;
  this.applyFilters();
}

  // Delete

  handleDelete(id) {
    if (!confirm('Are you sure you want to delete this employee?')) return;

    this.dataService.delete(id);
    this.table.render(this.dataService.getAll());
  }

  // Edit

  handleEdit(id) {
    const user = this.dataService.getAll().find(emp => emp.id === id);
    this.openModal(user);
  }

  // Modal

  initModalEvents() {
    this.saveBtn.addEventListener('click', () => this.handleSave());
    this.cancelBtn.addEventListener('click', () => this.closeModal());
    this.addEmployeeBtn.addEventListener('click', () => this.openModal());
  }

  openModal(user = null) {
    this.currentEditId = user ? user.id : null;

    if (user) {
      this.editName.value = user.fullName;
      this.editEmail.value = user.email;
      this.editDept.value = user.department;
      this.editSalary.value = user.salary;
      this.editStatus.value = user.status;
    } else {
      this.editName.value = '';
      this.editEmail.value = '';
      this.editDept.value = '';
      this.editSalary.value = '';
      this.editStatus.value = 'Active';
    }

    this.modal.classList.add('active');
  }

  closeModal() {
    this.modal.classList.remove('active');
  }

  // Handle Save

  handleSave() {
    const nameParts = this.editName.value.trim().split(' ');

    const employeeData = {
      id: this.currentEditId || Date.now(),
      firstName: nameParts[0] || '',
      lastName: nameParts.slice(1).join(' ') || '',
      email: this.editEmail.value,
      department: this.editDept.value,
      salary: Number(this.editSalary.value),
      status: this.editStatus.value
    };

    if (this.currentEditId) {
      this.dataService.delete(this.currentEditId);
    }

    this.dataService.add(employeeData);

    this.closeModal();
    this.table.render(this.dataService.getAll());
  }

  // Export Functionality
  initExportEvents() {
  this.exportJSONBtn.addEventListener('click', () => {
    const data = this.dataService.getAll();
    exportJSON(data);
  });

  this.exportCSVBtn.addEventListener('click', () => {
    const data = this.dataService.getAll().map(emp => ({
      id: emp.id,
      firstName: emp.firstName,
      lastName: emp.lastName,
      email: emp.email,
      department: emp.department,
      salary: emp.salary,
      status: emp.status
    }));

    exportCSV(data);
  });
}

 // Department Filter

initDepartmentFilters() {
  const checkboxes = document.querySelectorAll('.department-filters input');

  checkboxes.forEach(cb => {
    cb.addEventListener('change', () => {
      this.selectedDepartments = Array.from(checkboxes)
        .filter(c => c.checked)
        .map(c => c.value);

      this.applyFilters();
    });
  });
}

applyFilters() {
  let data = this.dataService.getAll();

  if (this.searchTerm) {
    data = this.dataService.search(this.searchTerm);
  }

  if (this.selectedDepartments.length) {
    data = data.filter(emp =>
      this.selectedDepartments.includes(emp.department)
    );
  }

  this.table.render(data);
}






}

new App().init();
