export default class SearchComponent {
  constructor(inputElement, onSearch) {
    this.input = inputElement;
    this.onSearch = onSearch;
    this.init();
  }

  init() {
    this.input.addEventListener('input', this.debounce(e => {
      this.onSearch(e.target.value);
    }, 400));
  }

  debounce(fn, delay) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }
}
