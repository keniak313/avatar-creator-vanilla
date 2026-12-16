import GUI from "lil-gui";
import App from "../App";

export default class Debug {
  constructor() {
    this.app = new App();
    this.active = window.location.hash === "#debug";

    if (this.active) {
      this.ui = new GUI({
        title: 'Avatar Debug'
      });
    }
  }
}
