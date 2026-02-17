export default class TableComponent {
  constructor(container, handlers = {}) {
    this.body = container.querySelector('.table-body');
    this.content = container.querySelector('.virtual-content');

    this.onEdit = handlers.onEdit;
    this.onDelete = handlers.onDelete;

    this.rowHeight = 60;
    this.visibleCount = 12;
    this.users = [];

    this.initEvents();
  }

  initEvents() {
    this.body.addEventListener('scroll', () => {
      this.renderVisibleRows();
    });

    this.body.addEventListener('click', (e) => {
      const row = e.target.closest('.data-row');
      if (!row) return;

      const id = Number(row.dataset.id);

      if (e.target.classList.contains('delete-btn')) {
        this.onDelete && this.onDelete(id);
      }

      if (e.target.classList.contains('edit-btn')) {
        this.onEdit && this.onEdit(id);
      }
    });
  }

  render(users) {
    this.users = users;
    this.content.style.height = `${this.users.length * this.rowHeight}px`;

    this.renderVisibleRows();
  }

  renderVisibleRows() {
    const scrollTop = this.body.scrollTop;
    const startIndex = Math.floor(scrollTop / this.rowHeight);
    const endIndex = startIndex + this.visibleCount;

    const visibleUsers = this.users.slice(startIndex, endIndex);

    this.content.innerHTML = '';

    visibleUsers.forEach((user, index) => {
      const row = document.createElement('div');
      row.classList.add('employee-row', 'data-row');
      row.dataset.id = user.id;

      row.style.position = 'absolute';
      row.style.top = `${(startIndex + index) * this.rowHeight}px`;
      row.style.left = '0';
      row.style.right = '0';

      row.innerHTML = `
        <div class="col name">${user.fullName}</div>
        <div class="col email">${user.email}</div>
        <div class="col dept">${user.department}</div>
        <div class="col salary">$${user.salary}</div>
        <div class="col status">
          <span class="badge ${user.status.toLowerCase()}">${user.status}</span>
        </div>
        <div class="col actions">
          <button class="edit-btn">Edit</button>
          <button class="delete-btn">Delete</button>
        </div>
      `;

      this.content.appendChild(row);
    });
  }
}
