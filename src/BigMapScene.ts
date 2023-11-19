import * as BABYLON from 'babylonjs';
import { Photodome } from './photodomes/photodome';

export class BigMapScene {
  private engine: BABYLON.Engine;
  private scene: BABYLON.Scene;
  private camera: BABYLON.ArcRotateCamera;
  private light: BABYLON.HemisphericLight;
  public photodomes: any[] = [];

  constructor(canvasElement: HTMLCanvasElement) {
  this.engine = new BABYLON.Engine(canvasElement, true);
  this.scene = new BABYLON.Scene(this.engine);

  const ground = BABYLON.MeshBuilder.CreateGround('ground', { width: 50, height: 50 });
  const groundMaterial = new BABYLON.StandardMaterial('groundMaterial');

  groundMaterial.diffuseColor = new BABYLON.Color3(0.4, 0.4, 0.4); // Grey color as placeholder
  ground.material = groundMaterial;

  this.createTree(new BABYLON.Vector3(5, 0.5, 5));
  this.createTree(new BABYLON.Vector3(-5, 0.5, -5));
  this.createTree(new BABYLON.Vector3(-5, 0.5, 5));
  this.createTree(new BABYLON.Vector3(5, 0.5, -5));

  this.camera = new BABYLON.ArcRotateCamera('camera', -Math.PI / 2, Math.PI / 2.5, 10, new BABYLON.Vector3(0, 0, 0));
  this.camera.attachControl(canvasElement, true);

  this.light = new BABYLON.HemisphericLight('light', new BABYLON.Vector3(0, 1, 0));

  this.engine.runRenderLoop(() => {
      this.scene.render();
  });

  window.addEventListener('resize', () => {
      this.engine.resize();
  });

  }

  createTree(position: BABYLON.Vector3) {
    const tree = BABYLON.MeshBuilder.CreateCylinder('tree', { diameterTop: 0, diameterBottom: 2, height: 4 });
    tree.position = position;
    const treeMaterial = new BABYLON.StandardMaterial('treeMaterial');
    treeMaterial.diffuseColor = new BABYLON.Color3(0.36, 0.2, 0.06); // Brown color as trunk
    tree.material = treeMaterial;
    return tree;
  }
}
