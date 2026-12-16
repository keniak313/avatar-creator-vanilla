import gsap from "gsap";
import App from "../App";

export default class Ui {
  constructor() {
    this.app = new App();
    this.resources = this.app.resources;
    this.el = document.querySelector("div#ui");

    this.categoryWrapper = document.querySelector("div#category-wrapper");
    this.categoryItemsWrapper = document.querySelector(
      "div#category-items-wrapper",
    );

    this.activeCategory = "Eyes";

    this.resources.on("ready", () => {
      this.avatar = this.app.world.avatar;

      this.createCategoryWithItems("Eyes", this.avatar.eyes.children);
      this.createCategoryWithItems("Hair", this.avatar.hair.children);

      this.gsap = gsap.from(".category-item", {
        translateX: "-100",
        opacity: 0,
        overwrite: "auto",
      });

      this.setActiveCategory();
      this.setActiveItem("Eyes");
      this.setActiveItem("Hair");

      this.setEvents();
    });
  }

  createCategoryWithItems(category, items) {
    const categoryButton = document.createElement("button");
    categoryButton.textContent = category;
    categoryButton.dataset.category = category;

    this.categoryWrapper.append(categoryButton);

    const categoryItems = document.createElement("div");
    categoryItems.classList.add("category-items");
    categoryItems.dataset.category = category;

    items.forEach((item, index) => {
      const itemButton = document.createElement("button");
      itemButton.textContent = item.name;
      itemButton.dataset.category = category;
      itemButton.dataset.id = index;
      itemButton.classList.add("category-item");

      categoryItems.append(itemButton);
    });

    this.categoryItemsWrapper.append(categoryItems);
  }

  setEvents() {
    //Categories
    this.categoryWrapper.addEventListener("pointerdown", (e) => {
      const target = e.target.closest("button");
      if (!target) return;

      this.activeCategory = target.textContent;
      this.setActiveCategory();
    });

    //Category items
    this.categoryItemsWrapper.addEventListener("pointerdown", (e) => {
      const target = e.target.closest("button");
      if (!target) return;

      const category = target.dataset.category;
      const item = Number(target.dataset.id);

      this.avatar.setPartActive(category, item);
      this.setActiveItem(category);
    });
  }

  setActiveCategory() {
    this.categoryWrapper.querySelectorAll("button").forEach((node) => {
      if (node.dataset.category === this.activeCategory) {
        node.classList.add("active");
      } else {
        node.classList.remove("active");
      }
    });

    this.gsap.restart();

    this.categoryItemsWrapper
      .querySelectorAll(".category-items")
      .forEach((node) => {
        if (node.dataset.category === this.activeCategory) {
          node.classList.remove("hidden");
        } else {
          node.classList.add("hidden");
        }
      });
  }

  setActiveItem(category) {
    const curCategoryItems = this.categoryItemsWrapper.querySelector(
      `[data-category="${category}"]`,
    );

    curCategoryItems.querySelectorAll("button").forEach((node) => {
      if (Number(node.dataset.id) === this.avatar[`active${category}`]) {
        node.classList.add("active");
      } else {
        node.classList.remove("active");
      }
    });
  }
}
