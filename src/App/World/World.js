import * as THREE from "three";
import App from "../App";
import Avatar from "../Avatar/Avatar";

export default class World {
  constructor() {
    this.app = new App();
    this.scene = this.app.scene;

    this.resources = this.app.resources;

    this.resources.on("ready", () => {
      this.avatar = new Avatar();
    });
  }
}
