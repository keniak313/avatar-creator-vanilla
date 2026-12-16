import App from "../App";
import EventEmitter from "../Utils/EventEmitter";

export default class Avatar {
  constructor() {
  

    this.app = new App();
    this.scene = this.app.scene;

    this.resource = this.app.resources.items.avatar;

    this.activeHair = 0;
    this.activeEyes = 0;

    this.setModel();
    this.setPartVisible("Hair");
    this.setPartVisible("Eyes");
  }

  setModel() {
    this.model = this.resource.scene.children[0];
    this.eyes = this.model.children.find((ch) => ch.name === "eyes");
    this.hair = this.model.children.find((ch) => ch.name === "hair");

    this.scene.add(this.model);

  }

  setPartVisible(category) {
    this[category.toLowerCase()].children.forEach((child, index) => {
      child.visible = index === this[`active${category}`];
    });
  }

  setPartActive(category, index) {
    if (this[`active${category}`] === index) return;
    this[`active${category}`] = index;
    this.setPartVisible(category);
  }
}
