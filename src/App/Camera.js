import * as THREE from "three";
import App from "./App";
import { OrbitControls } from "three/examples/jsm/Addons.js";

export default class Camera {
  constructor() {
    this.app = new App();

    this.sizes = this.app.sizes;
    this.scene = this.app.scene;
    this.canvas = this.app.canvas;
    this.debug = this.app.debug;

    this.debugObject = {
      position: new THREE.Vector3(0, 1, 3),
      target: new THREE.Vector3(0, 1, 0),
    };

    this.setInstance();
    this.setControls();

    if (this.debug.active) {
      this.debugFolder = this.debug.ui.addFolder("Camera");
      const pos = this.debugFolder.addFolder("Position");
      const target = this.debugFolder.addFolder("Target");
      pos
        .add(this.debugObject.position, "x")
        .min(-5)
        .max(5)
        .step(0.01)
        .onChange(() => {
          this.instance.position.copy(this.debugObject.position);
        });
      pos
        .add(this.debugObject.position, "y")
        .min(-5)
        .max(5)
        .step(0.01)
        .onChange(() => {
          this.instance.position.copy(this.debugObject.position);
        });
      pos
        .add(this.debugObject.position, "z")
        .min(-5)
        .max(5)
        .step(0.01)
        .onChange(() => {
          this.instance.position.copy(this.debugObject.position);
        });

      target.add(this.debugObject.target, "x").min(-5).max(5).step(0.01);
      target.add(this.debugObject.target, "y").min(-5).max(5).step(0.01);
      target.add(this.debugObject.target, "z").min(-5).max(5).step(0.01);
    }
  }

  setInstance() {
    this.instance = new THREE.PerspectiveCamera(
      40,
      this.sizes.width / this.sizes.height,
      0.1,
      100,
    );
    this.instance.position.copy(this.debugObject.position);
    this.scene.add(this.instance);
  }

  setControls() {
    this.controls = new OrbitControls(this.instance, this.canvas);
    this.controls.enableDamping = true;
    this.controls.target = this.debugObject.target;
  }

  resize() {
    this.instance.aspect = this.sizes.width / this.sizes.height;
    this.instance.updateProjectionMatrix();
  }

  update() {
    this.controls.update();
  }
}
