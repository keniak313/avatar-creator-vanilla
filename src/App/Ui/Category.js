import App from "../App";

export default class Category {
  constructor(category, items) {
    this.app = new App();
    this.ui = this.app.ui;
    this.category = category;
    this.items = items;

    this.initCategory();
    this.initCategoryItems();

    this.isActive = this.ui.activeCategory === category;
  }

  get isActive() {}

  set isActive(value) {
    this._isActive = value;

    console.log('Active change', this.isActive)
  }

  initCategory() {
    const el = document.createElement("button");
    el.textContent = this.category;
    this.ui.el.querySelector("div#category-wrapper").append(el);

    this.ui.el.querySelector("div#category-wrapper").addEventListener('pointerDown', (e) => {
      console.log(e)
    })
  }

  initCategoryItems() {
    const parent = this.ui.el.querySelector("div#category-items-wrapper");

    const items = document.createElement("div");
    items.classList.add("category-items");
    items.dataset.category = this.category;

    this.items.forEach((item) => {
      const btn = document.createElement("button");
      btn.textContent = item.name;

      items.append(btn);
    });

    parent.append(items);
  }
}
