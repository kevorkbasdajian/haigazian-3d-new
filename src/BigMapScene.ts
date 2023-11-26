import * as BABYLON from 'babylonjs';
import { GLTFFileLoader } from '@babylonjs/loaders';
import 'babylonjs-loaders';

export class BigMapScene {
  private engine: BABYLON.Engine;
  private scene: BABYLON.Scene;
  private camera: BABYLON.ArcRotateCamera;
  private light: BABYLON.HemisphericLight;
  public photodomes: any[] = [];

  constructor(canvasElement: HTMLCanvasElement) {
    this.engine = new BABYLON.Engine(canvasElement, true);
    this.scene = new BABYLON.Scene(this.engine);

    const ground = BABYLON.MeshBuilder.CreateGround('ground', { width: 500, height: 500 });
    const groundMaterial = new BABYLON.StandardMaterial('groundMaterial');

    groundMaterial.diffuseColor = new BABYLON.Color3(0.4, 0.4, 0.4); // Grey color as placeholder
    ground.material = groundMaterial;

    this.createTree(new BABYLON.Vector3(5, 0.5, 5));

    this.camera = new BABYLON.ArcRotateCamera('camera', -Math.PI / 2, Math.PI / 2.5, 500, new BABYLON.Vector3(0, 0, 0));
    // this.camera.lowerRadiusLimit = this.camera.upperRadiusLimit = this.camera.radius;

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
    BABYLON.SceneLoader.Append(
      '/3d-objects/',
      'tree_animate.glb',
      this.scene,
      (scene) => {
        // clone meshes[2] and meshes [3]
        const trunk = scene.meshes[2].clone('trunk', null, undefined);
        const leaves = scene.meshes[3].clone('leaves', null, undefined);

        // set position of trunk and leaves
        trunk!.position = new BABYLON.Vector3(position.x+100, position.y, position.z);
        leaves!.position = new BABYLON.Vector3(position.x+100, position.y, position.z);

      }
    );
  }
}
